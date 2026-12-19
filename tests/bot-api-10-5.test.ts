import { describe, expect, test } from "bun:test";
import type {
	TelegramBotFullInfo,
	TelegramMessage,
	TelegramWidgetQuery,
} from "@gramio/types";
import {
	BotFullInfo,
	CallbackQueryContext,
	ChatShareTheme,
	MessageContext,
	PaidMessagesWaivedContext,
	SharedWidgetQueryContext,
	TextQuote,
	TonWalletCard,
	TonWalletTransferContext,
	Update,
	User,
	WidgetQueryContext,
	WriteAccessAllowed,
	contextsMappings,
	type BotLike,
} from "../src/index.ts";

function fixture() {
	const calls: { method: string; params: Record<string, unknown> }[] = [];
	const bot: BotLike = {
		// These test doubles implement only the transport and derive storage.
		__Derives: {} as BotLike["__Derives"],
		api: new Proxy({} as BotLike["api"], {
			get:
				(_target, method: string) =>
				async (params: Record<string, unknown>) => {
					calls.push({ method, params });
					return { message_id: 9, date: 0, chat: { id: 42, type: "private" } };
				},
		}),
		downloadFile() {
			throw new Error("Downloads are not used by these tests");
		},
	};
	return { bot, calls };
}

const user = { id: 42, is_bot: false, first_name: "Ada" };
const message: TelegramMessage = {
	message_id: 1,
	date: 0,
	chat: { id: 42, type: "private" },
};
const query: TelegramWidgetQuery = {
	id: "query",
	from: user,
	chat_instance: "instance",
	inline_message_id: "inline",
	type: { type: "data" },
	data: "refresh",
	widget_id: "shared",
};

describe("Bot API 10.4 widget contexts", () => {
	test("widget edits reject missing destinations before calling the API", async () => {
		const { bot, calls } = fixture();
		const payload = { ...query, inline_message_id: undefined };
		const ctx = new WidgetQueryContext({
			bot,
			payload,
			update: { update_id: 1, widget_query: payload },
			updateId: 1,
		});
		expect(() => ctx.editWidgetData({ chat_data: "next" })).toThrow(
			"destination",
		);
		expect(calls).toHaveLength(0);
		await ctx.editWidgetData({
			inline_message_id: "explicit",
			chat_data: "next",
		});
		expect(calls[0].params.inline_message_id).toBe("explicit");
	});

	test("inline widgets expose wrapped data, answer, edit and clone", async () => {
		const { bot, calls } = fixture();
		const update = { update_id: 1, widget_query: query };
		const ctx = new WidgetQueryContext({
			bot,
			update,
			payload: query,
			updateId: 1,
		});
		expect(ctx.from.firstName).toBe("Ada");
		expect(ctx.senderId).toBe(42);
		expect(ctx.chatId).toBeUndefined();
		expect(ctx.type.type).toBe("data");
		expect(ctx.data).toBe("refresh");
		expect(ctx.clone().id).toBe("query");
		expect(new Update(update).widgetQuery?.id).toBe("query");
		await ctx.answer("ok");
		await ctx.editWidgetData({ chat_data: "next" });
		await ctx.editSharedWidgetData("public");
		expect(calls).toEqual([
			{
				method: "answerWidgetQuery",
				params: { widget_query_id: "query", data: "ok" },
			},
			{
				method: "editMessageWidgetData",
				params: { inline_message_id: "inline", chat_data: "next" },
			},
			{
				method: "editSharedWidgetData",
				params: { widget_id: "shared", public_data: "public" },
			},
		]);
		expect(contextsMappings.widget_query).toBe(WidgetQueryContext);
	});

	test("chat widgets address edits by chat/message; unshared widgets reject shared edits", async () => {
		const { bot, calls } = fixture();
		const payload = {
			...query,
			inline_message_id: undefined,
			chat: message.chat,
			message_id: 1,
			widget_id: undefined,
		};
		const ctx = new WidgetQueryContext({
			bot,
			update: { update_id: 1, widget_query: payload },
			payload,
			updateId: 1,
		});
		await ctx.editWidgetData({ public_data: "new" });
		expect(calls[0].params).toEqual({
			chat_id: 42,
			message_id: 1,
			public_data: "new",
		});
		expect(() => ctx.editSharedWidgetData("new")).toThrow("shared widget");
	});

	test("shared widget updates do not invent a destination chat", async () => {
		const { bot, calls } = fixture();
		const payload = {
			id: "shared-query",
			from: user,
			type: { type: "data" as const },
			data: "next",
			widget_id: "shared",
		};
		const update = { update_id: 2, shared_widget_query: payload };
		const ctx = new SharedWidgetQueryContext({
			bot,
			update,
			payload,
			updateId: 2,
		});
		await ctx.answer("done");
		expect(calls[0].params).toEqual({
			widget_query_id: "shared-query",
			data: "done",
		});
		expect(new Update(update).sharedWidgetQuery?.widgetId).toBe("shared");
		expect(contextsMappings.shared_widget_query).toBe(SharedWidgetQueryContext);
	});
});

describe("Bot API 10.4 service messages and delivery", () => {
	test("new services are recognized and routed", () => {
		const { bot } = fixture();
		const payload = {
			...message,
			ton_wallet_transfer: {
				transaction_id: "tx",
				peer_address: "address",
				amount: "1000000000",
				comment: "Thanks",
			},
		};
		const ctx = new MessageContext({ bot, payload });
		expect(ctx.eventType).toBe("ton_wallet_transfer");
		expect(ctx.isServiceMessage()).toBe(true);
		expect(ctx.tonWalletTransfer?.amount).toBe("1000000000");
		const transfer = new TonWalletTransferContext({
			bot,
			payload,
			update: { update_id: 3, message: payload },
			updateId: 3,
		});
		expect(transfer.transactionId).toBe("tx");
		const waived = new MessageContext({
			bot,
			payload: { ...message, paid_messages_waived: {} },
		});
		expect(waived.eventType).toBe("paid_messages_waived");
		expect(contextsMappings.paid_messages_waived).toBe(
			PaidMessagesWaivedContext,
		);
	});

	test("widget sends and edits use context addresses", async () => {
		const { bot, calls } = fixture();
		const ctx = new MessageContext({ bot, payload: message });
		await ctx.sendWidget("<b>Hi</b>", { allow_queries: true });
		await ctx.sendSharedWidget("shared");
		await ctx.editWidgetData({ chat_data: "next" });
		expect(calls.map((call) => call.method)).toEqual([
			"sendWidget",
			"sendSharedWidget",
			"editMessageWidgetData",
		]);
		expect(calls[0].params.chat_id).toBe(42);
		expect(calls[0].params.html).toBe("<b>Hi</b>");
		expect(calls[2].params.message_id).toBe(1);
	});

	test("ephemeral replies can omit both chat and receiver; explicit destinations still win", async () => {
		const { bot, calls } = fixture();
		const ctx = new CallbackQueryContext({
			bot,
			update: { update_id: 1 },
			updateId: 1,
			payload: {
				id: "cb",
				from: user,
				chat_instance: "instance",
				inline_message_id: "inline",
			},
		});
		await ctx.send("Private", {
			ephemeral_message_parameters: { callback_query_id: ctx.id },
		});
		await ctx.sendPhoto("photo", {
			ephemeral_message_parameters: { callback_query_id: ctx.id },
		});
		await ctx.sendRichMessage(
			{ markdown: "Private" },
			{ ephemeral_message_parameters: { callback_query_id: ctx.id } },
		);
		await ctx.send("Explicit", {
			chat_id: -1,
			ephemeral_message_parameters: {
				callback_query_id: ctx.id,
				receiver_user_id: 42,
			},
		});
		for (const call of calls.slice(0, 3))
			expect(JSON.stringify(call.params)).not.toContain("chat_id");
		expect(calls[3].params.chat_id).toBe(-1);
	});
});

describe("Bot API 10.5 response wrappers", () => {
	test("getMe capabilities belong to BotFullInfo, not ordinary users", () => {
		const payload: TelegramBotFullInfo = {
			id: 7,
			is_bot: true,
			first_name: "Bot",
			active_usernames: ["bot"],
			can_join_groups: true,
			can_read_all_group_messages: false,
			supports_guest_queries: false,
			supports_inline_queries: true,
			needs_inline_query_location: false,
			can_connect_to_business: false,
			has_main_web_app: false,
			has_topics_enabled: true,
			allows_users_to_create_topics: true,
			has_topic_sidebar: true,
			can_manage_bots: false,
			supports_join_request_queries: false,
		};
		const info = new BotFullInfo(payload);
		expect(info.firstName).toBe("Bot");
		expect(info.canJoinGroups()).toBe(true);
		expect(info.activeUsernames).toEqual(["bot"]);
		expect(info.hasTopicSidebar).toBe(true);
		expect("canJoinGroups" in new User(user)).toBe(false);
	});

	test("new nested fields preserve data and memoize wrapped values", () => {
		const allowance = new WriteAccessAllowed({ inviter: user });
		expect(allowance.inviter?.firstName).toBe("Ada");
		expect(allowance.inviter).toBe(allowance.inviter);
		const card = new TonWalletCard({
			address: "wallet",
			amount: "9007199254740993",
			stickers: [],
		});
		expect(card.amount).toBe("9007199254740993");
		const theme = new ChatShareTheme({
			type: "emoji",
			emojis: [{ type: "custom_emoji", custom_emoji_id: "emoji" }],
		});
		expect(theme.emojis?.[0].customEmojiId).toBe("emoji");
		const quote = new TextQuote({
			text: "quoted",
			position: 0,
			rich_texts: [{ type: "bold", text: "quoted" }],
		});
		expect(quote.richTexts).toEqual([{ type: "bold", text: "quoted" }]);
	});
});
