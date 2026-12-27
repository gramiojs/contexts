import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API EmojiTypeEmoji](https://core.telegram.org/bots/api#emojitypeemoji) */
@Inspectable()
export class EmojiTypeEmoji {
	constructor(public payload: TelegramObjects.TelegramEmojiTypeEmoji) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Type of the emoji, always “emoji”
	 */
	@Inspect()
	get type() {
		return this.payload.type;
	}

	/**
	 * The emoji
	 */
	@Inspect()
	get emoji() {
		return this.payload.emoji;
	}
}
