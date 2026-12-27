import type { TelegramObjects } from "@gramio/types";
import { inspectable } from "inspectable";
import { Message } from "../structures/message";
import type { BotLike, Constructor } from "../types";
import { applyMixins } from "../utils";
import { Context } from "./context";
import {
	ChatActionMixin,
	ChatMemberControlMixin,
	CloneMixin,
	NodeMixin,
	PinsMixin,
	SendMixin,
	TargetMixin,
} from "./mixins/index";

interface TonWalletTransferContextOptions<Bot extends BotLike> {
	bot: Bot;
	update: TelegramObjects.TelegramUpdate;
	payload: TelegramObjects.TelegramMessage;
	updateId: number;
}

/** A service message about a TON wallet transfer. */
class TonWalletTransferContext<Bot extends BotLike> extends Context<Bot> {
	payload: TelegramObjects.TelegramMessage;
	private event: TelegramObjects.TelegramTonWalletTransfer;

	constructor(options: TonWalletTransferContextOptions<Bot>) {
		super({
			bot: options.bot,
			updateType: "ton_wallet_transfer",
			updateId: options.updateId,
			update: options.update,
		});

		this.payload = options.payload;
		const event = this.payload.ton_wallet_transfer;
		if (!event)
			throw new TypeError("Missing ton_wallet_transfer service event");
		this.event = event;
	}

	get transactionId() {
		return this.event.transaction_id;
	}
	get peerAddress() {
		return this.event.peer_address;
	}
	get amount() {
		return this.event.amount;
	}
	get comment() {
		return this.event.comment;
	}
}

interface TonWalletTransferContext<Bot extends BotLike>
	extends Constructor<TonWalletTransferContext<Bot>>,
		Message,
		TargetMixin,
		SendMixin<Bot>,
		ChatActionMixin<Bot>,
		NodeMixin<Bot>,
		ChatMemberControlMixin<Bot>,
		PinsMixin<Bot>,
		CloneMixin<
			Bot,
			TonWalletTransferContext<Bot>,
			TonWalletTransferContextOptions<Bot>
		> {}

applyMixins(TonWalletTransferContext, [
	Message,
	TargetMixin,
	SendMixin,
	ChatActionMixin,
	NodeMixin,
	ChatMemberControlMixin,
	PinsMixin,
	CloneMixin,
]);

inspectable(TonWalletTransferContext, {
	serialize(context) {
		return {
			id: context.id,
			from: context.from,
			senderId: context.senderId,
			createdAt: context.createdAt,
			chat: context.chat,
			chatId: context.chatId,
			chatType: context.chatType,
		};
	},
});

export { TonWalletTransferContext };
