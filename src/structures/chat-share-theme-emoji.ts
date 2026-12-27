import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { EmojiType } from "./emoji-type";

/** [Telegram Bot API ChatShareThemeEmoji](https://core.telegram.org/bots/api#chatsharethemeemoji) */
@Inspectable()
export class ChatShareThemeEmoji {
	constructor(public payload: TelegramObjects.TelegramChatShareThemeEmoji) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Type of the theme, always “emoji”
	 */
	@Inspect()
	get type() {
		return this.payload.type;
	}

	/**
	 * The emoji; 0-6 regular or custom emoji
	 */
	@Inspect()
	get emojis() {
		return this.payload.emojis.map((value) => new EmojiType(value));
	}

	/**
	 * *Optional*. Identifier of the backdrop used as the background; omitted if the default background is used. Use [getChatShareThemeBackdrops](https://core.telegram.org/bots/api#getchatsharethemebackdrops) to get details about the backdrop.
	 */
	@Inspect({ nullable: false })
	get backgroundBackdropId() {
		return this.payload.background_backdrop_id;
	}
}

memoizeGetters(ChatShareThemeEmoji, ["emojis"]);
