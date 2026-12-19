import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { UniqueGiftBackdropColors } from "./unique-gift-backdrop-colors";

/** [Telegram Bot API ChatShareThemeBackdrop](https://core.telegram.org/bots/api#chatsharethemebackdrop) */
@Inspectable()
export class ChatShareThemeBackdrop {
	constructor(public payload: TelegramObjects.TelegramChatShareThemeBackdrop) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Unique identifier of the backdrop
	 */
	@Inspect()
	get id() {
		return this.payload.id;
	}

	/**
	 * Name of the backdrop
	 */
	@Inspect()
	get name() {
		return this.payload.name;
	}

	/**
	 * Colors of the backdrop
	 */
	@Inspect()
	get colors() {
		return new UniqueGiftBackdropColors(this.payload.colors);
	}
}

memoizeGetters(ChatShareThemeBackdrop, ["colors"]);
