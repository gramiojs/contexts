import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { User } from "./user";
import { WidgetQueryType } from "./widget-query-type";

/** [Telegram Bot API SharedWidgetQuery](https://core.telegram.org/bots/api#sharedwidgetquery) */
@Inspectable()
export class SharedWidgetQuery {
	constructor(public payload: TelegramObjects.TelegramSharedWidgetQuery) {}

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
	 * Unique identifier of the shared widget, which sent the query
	 */
	@Inspect()
	get widgetId() {
		return this.payload.widget_id;
	}
}

memoizeGetters(SharedWidgetQuery, ["from", "type"]);
