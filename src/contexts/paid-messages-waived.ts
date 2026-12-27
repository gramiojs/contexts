import type { TelegramObjects } from "@gramio/types";
import { inspectable } from "inspectable";
import { PaidMessagesWaived } from "../structures/paid-messages-waived";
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

interface PaidMessagesWaivedContextOptions<Bot extends BotLike> {
	bot: Bot;
	update: TelegramObjects.TelegramUpdate;
	payload: TelegramObjects.TelegramMessage;
	updateId: number;
}

/** A service message about waived paid-message fees. */
class PaidMessagesWaivedContext<Bot extends BotLike> extends Context<Bot> {
	payload: TelegramObjects.TelegramMessage;
	private event: TelegramObjects.TelegramPaidMessagesWaived;

	constructor(options: PaidMessagesWaivedContextOptions<Bot>) {
		super({
			bot: options.bot,
			updateType: "paid_messages_waived",
			updateId: options.updateId,
			update: options.update,
		});

		this.payload = options.payload;
		const event = this.payload.paid_messages_waived;
		if (!event)
			throw new TypeError("Missing paid_messages_waived service event");
		this.event = event;
	}

	/** The sender used a link waiving the paid-message fee. */
	get paidMessagesWaived() {
		return new PaidMessagesWaived(this.event);
	}
}

interface PaidMessagesWaivedContext<Bot extends BotLike>
	extends Constructor<PaidMessagesWaivedContext<Bot>>,
		Message,
		TargetMixin,
		SendMixin<Bot>,
		ChatActionMixin<Bot>,
		NodeMixin<Bot>,
		ChatMemberControlMixin<Bot>,
		PinsMixin<Bot>,
		CloneMixin<
			Bot,
			PaidMessagesWaivedContext<Bot>,
			PaidMessagesWaivedContextOptions<Bot>
		> {}

applyMixins(PaidMessagesWaivedContext, [
	Message,
	TargetMixin,
	SendMixin,
	ChatActionMixin,
	NodeMixin,
	ChatMemberControlMixin,
	PinsMixin,
	CloneMixin,
]);

inspectable(PaidMessagesWaivedContext, {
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

export { PaidMessagesWaivedContext };
