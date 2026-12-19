import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { UniqueGift } from "./unique-gift";

/** [Telegram Bot API ChatShareThemeUniqueGift](https://core.telegram.org/bots/api#chatsharethemeuniquegift) */
@Inspectable()
export class ChatShareThemeUniqueGift {
	constructor(
		public payload: TelegramObjects.TelegramChatShareThemeUniqueGift,
	) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Type of the theme, always “unique\_gift”
	 */
	@Inspect()
	get type() {
		return this.payload.type;
	}

	/**
	 * The gift
	 */
	@Inspect()
	get gift() {
		return new UniqueGift(this.payload.gift);
	}
}

memoizeGetters(ChatShareThemeUniqueGift, ["gift"]);
