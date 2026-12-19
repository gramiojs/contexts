import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API PaidMessagesWaived](https://core.telegram.org/bots/api#paidmessageswaived) */
@Inspectable()
export class PaidMessagesWaived {
	constructor(public payload: TelegramObjects.TelegramPaidMessagesWaived) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}
}
