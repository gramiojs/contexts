import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API EmojiTypeCustomEmoji](https://core.telegram.org/bots/api#emojitypecustomemoji) */
@Inspectable()
export class EmojiTypeCustomEmoji {
	constructor(public payload: TelegramObjects.TelegramEmojiTypeCustomEmoji) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Type of the emoji, always “custom\_emoji”
	 */
	@Inspect()
	get type() {
		return this.payload.type;
	}

	/**
	 * Identifier of the custom emoji. Use [getCustomEmojiStickers](https://core.telegram.org/bots/api#getcustomemojistickers) to get full information about the sticker.
	 */
	@Inspect()
	get customEmojiId() {
		return this.payload.custom_emoji_id;
	}
}
