import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API EmojiType](https://core.telegram.org/bots/api#emojitype) */
@Inspectable()
export class EmojiType {
	constructor(public payload: TelegramObjects.TelegramEmojiType) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Discriminator: emoji or custom_emoji.
	 */
	@Inspect({ nullable: false })
	get type() {
		return "type" in this.payload ? this.payload.type : undefined;
	}

	/**
	 * The emoji
	 */
	@Inspect({ nullable: false })
	get emoji() {
		return "emoji" in this.payload ? this.payload.emoji : undefined;
	}

	/**
	 * Identifier of the custom emoji. Use [getCustomEmojiStickers](https://core.telegram.org/bots/api#getcustomemojistickers) to get full information about the sticker.
	 */
	@Inspect({ nullable: false })
	get customEmojiId() {
		return "custom_emoji_id" in this.payload
			? this.payload.custom_emoji_id
			: undefined;
	}
}
