import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { EmojiType } from "./emoji-type";
import { UniqueGift } from "./unique-gift";

/** [Telegram Bot API ChatShareTheme](https://core.telegram.org/bots/api#chatsharetheme) */
@Inspectable()
export class ChatShareTheme {
	constructor(public payload: TelegramObjects.TelegramChatShareTheme) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Theme discriminator: emoji or unique_gift.
	 */
	@Inspect({ nullable: false })
	get type() {
		return "type" in this.payload ? this.payload.type : undefined;
	}

	/**
	 * The emoji; 0-6 regular or custom emoji
	 */
	@Inspect({ nullable: false })
	get emojis() {
		return ("emojis" in this.payload ? this.payload.emojis : undefined)?.map(
			(value) => new EmojiType(value),
		);
	}

	/**
	 * *Optional*. Identifier of the backdrop used as the background; omitted if the default background is used. Use [getChatShareThemeBackdrops](https://core.telegram.org/bots/api#getchatsharethemebackdrops) to get details about the backdrop.
	 */
	@Inspect({ nullable: false })
	get backgroundBackdropId() {
		return "background_backdrop_id" in this.payload
			? this.payload.background_backdrop_id
			: undefined;
	}

	/**
	 * The gift
	 */
	@Inspect({ nullable: false })
	get gift() {
		const value = "gift" in this.payload ? this.payload.gift : undefined;
		return value == null ? undefined : new UniqueGift(value);
	}
}

memoizeGetters(ChatShareTheme, ["emojis", "gift"]);
