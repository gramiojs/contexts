import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API Widget](https://core.telegram.org/bots/api#widget) */
@Inspectable()
export class Widget {
	constructor(public payload: TelegramObjects.TelegramWidget) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * *Optional*. Unique identifier of the shared widget, which can be used to send the widget again using the method [sendSharedWidget](https://core.telegram.org/bots/api#sendsharedwidget); omitted if the widget isn't shared
	 */
	@Inspect({ nullable: false })
	get id() {
		return this.payload.id;
	}

	/**
	 * *Optional*. Width of the widget in logical pixels; omitted if the widget must occupy the whole width of the message bubble
	 */
	@Inspect({ nullable: false })
	get width() {
		return this.payload.width;
	}

	/**
	 * *Optional*. Height of the widget in logical pixels; omitted if the height of the widget isn't fixed
	 */
	@Inspect({ nullable: false })
	get height() {
		return this.payload.height;
	}

	/**
	 * HTML code of the widget
	 */
	@Inspect()
	get html() {
		return this.payload.html;
	}

	/**
	 * *Optional*. Public data of the widget, which is available wherever the widget is shown. All messages with a shared widget have the same public data.
	 */
	@Inspect({ nullable: false })
	get publicData() {
		return this.payload.public_data;
	}

	/**
	 * *Optional*. Data of the widget, which is specific to the message
	 */
	@Inspect({ nullable: false })
	get chatData() {
		return this.payload.chat_data;
	}
}
