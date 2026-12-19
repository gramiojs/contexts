import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { ChatShareThemeBackdrop } from "./chat-share-theme-backdrop";

/** [Telegram Bot API ChatShareThemeBackdrops](https://core.telegram.org/bots/api#chatsharethemebackdrops) */
@Inspectable()
export class ChatShareThemeBackdrops {
	constructor(
		public payload: TelegramObjects.TelegramChatShareThemeBackdrops,
	) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * The list of backdrops
	 */
	@Inspect()
	get backdrops() {
		return this.payload.backdrops.map(
			(value) => new ChatShareThemeBackdrop(value),
		);
	}
}

memoizeGetters(ChatShareThemeBackdrops, ["backdrops"]);
