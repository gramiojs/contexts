import type { TelegramObjects, TelegramParams } from "@gramio/types";
import { inspectable } from "inspectable";
import { WidgetQuery } from "../structures/widget-query";
import type { BotLike, Constructor, Optional } from "../types";
import { applyMixins } from "../utils";
import { Context } from "./context";
import { CloneMixin, SendMixin } from "./mixins/index";

interface WidgetQueryContextOptions<Bot extends BotLike> {
	bot: Bot;
	update: TelegramObjects.TelegramUpdate;
	payload: TelegramObjects.TelegramWidgetQuery;
	updateId: number;
}

/** A query from a widget sent by the bot. */
class WidgetQueryContext<Bot extends BotLike> extends Context<Bot> {
	payload: TelegramObjects.TelegramWidgetQuery;
	constructor(options: WidgetQueryContextOptions<Bot>) {
		super({
			bot: options.bot,
			update: options.update,
			updateId: options.updateId,
			updateType: "widget_query",
		});
		this.payload = options.payload;
	}
	get senderId() {
		return this.from.id;
	}
	get chatId() {
		return this.chat?.id;
	}
	get messageId() {
		return this.payload.message_id;
	}
	/** Updates widget data in the originating message, including inline widgets. */
	editWidgetData(
		params: Optional<
			TelegramParams.EditMessageWidgetDataParams,
			"chat_id" | "message_id" | "inline_message_id"
		> = {},
	) {
		const target = this.inlineMessageId
			? { inline_message_id: this.inlineMessageId }
			: { chat_id: this.chatId, message_id: this.messageId };
		const resolved = { ...target, ...params };
		if (
			resolved.inline_message_id === undefined &&
			(resolved.chat_id === undefined || resolved.message_id === undefined)
		)
			throw new TypeError(
				"Widget edit requires a chat/message or inline message destination",
			);
		return this.bot.api.editMessageWidgetData({
			...resolved,
		});
	}
	/** Answers the query without inferring a chat destination. */
	answer(data?: TelegramParams.AnswerWidgetQueryParams["data"]) {
		return this.bot.api.answerWidgetQuery({ widget_query_id: this.id, data });
	}
	answerWidgetQuery(
		params: Optional<
			TelegramParams.AnswerWidgetQueryParams,
			"widget_query_id"
		> = {},
	) {
		return this.bot.api.answerWidgetQuery({
			widget_query_id: this.id,
			...params,
		});
	}
	/** Updates public data of the shared widget. */
	editSharedWidgetData(
		publicData: string,
		params: Optional<
			TelegramParams.EditSharedWidgetDataParams,
			"widget_id" | "public_data"
		> = {},
	) {
		if (!this.widgetId)
			throw new TypeError("This query does not refer to a shared widget");
		return this.bot.api.editSharedWidgetData({
			widget_id: this.widgetId,
			public_data: publicData,
			...params,
		});
	}
}

interface WidgetQueryContext<Bot extends BotLike>
	extends Constructor<WidgetQueryContext<Bot>>,
		WidgetQuery,
		Omit<SendMixin<Bot>, "chatId">,
		CloneMixin<Bot, WidgetQueryContext<Bot>, WidgetQueryContextOptions<Bot>> {}
applyMixins(WidgetQueryContext, [WidgetQuery, SendMixin, CloneMixin]);
inspectable(WidgetQueryContext, {
	serialize(context) {
		return {
			id: context.id,
			from: context.from,
			type: context.type,
			data: context.data,
			widgetId: context.widgetId,
		};
	},
});
export { WidgetQueryContext };
