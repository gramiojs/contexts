import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { User } from "./user";
import { Chat } from "./chat";
import { WidgetQueryType } from "./widget-query-type";

/** [Telegram Bot API WidgetQuery](https://core.telegram.org/bots/api#widgetquery) */
@Inspectable()
export class WidgetQuery {
	constructor(public payload: TelegramObjects.TelegramWidgetQuery) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Unique identifier for this query
	 */
	@Inspect()
	get id() {
		return this.payload.id;
	}

	/**
	 * Sender
	 */
	@Inspect()
	get from() {
		return new User(this.payload.from);
	}

	/**
	 * *Optional*. Chat with the message containing the widget; omitted if the widget is in an inline message
	 */
	@Inspect({ nullable: false })
	get chat() {
		return this.payload.chat == null ? undefined : new Chat(this.payload.chat);
	}

	/**
	 * *Optional*. Identifier of the message containing the widget; omitted if the widget is in an inline message
	 */
	@Inspect({ nullable: false })
	get messageId() {
		return this.payload.message_id;
	}

	/**
	 * *Optional*. Identifier of the inline message containing the widget
	 */
	@Inspect({ nullable: false })
	get inlineMessageId() {
		return this.payload.inline_message_id;
	}

	/**
	 * Global identifier, uniquely corresponding to the chat to which the message with the widget was sent
	 */
	@Inspect()
	get chatInstance() {
		return this.payload.chat_instance;
	}

	/**
	 * *Optional*. For widgets in inline messages, type of the chat to which the message was sent. Can be either “sender” for a private chat with the inline query sender, “private”, “group”, “supergroup”, or “channel”.
	 */
	@Inspect({ nullable: false })
	get chatType() {
		return this.payload.chat_type;
	}

	/**
	 * Type of the query
	 */
	@Inspect()
	get type() {
		return new WidgetQueryType(this.payload.type);
	}

	/**
	 * Data of the query, 1-64 bytes
	 */
	@Inspect()
	get data() {
		return this.payload.data;
	}

	/**
	 * *Optional*. Unique identifier of the shared widget, which sent the query; omitted if the widget isn't shared
	 */
	@Inspect({ nullable: false })
	get widgetId() {
		return this.payload.widget_id;
	}
}

memoizeGetters(WidgetQuery, ["from", "chat", "type"]);
