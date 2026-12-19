import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { WidgetQueryWallet } from "./widget-query-wallet";

/** [Telegram Bot API WidgetQueryTypeSignData](https://core.telegram.org/bots/api#widgetquerytypesigndata) */
@Inspectable()
export class WidgetQueryTypeSignData {
	constructor(
		public payload: TelegramObjects.TelegramWidgetQueryTypeSignData,
	) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Type of the query, always “sign\_data”
	 */
	@Inspect()
	get type() {
		return this.payload.type;
	}

	/**
	 * The wallet that signed the data
	 */
	@Inspect()
	get wallet() {
		return new WidgetQueryWallet(this.payload.wallet);
	}

	/**
	 * JSON-serialized signed data
	 */
	@Inspect()
	get signData() {
		return this.payload.sign_data;
	}
}

memoizeGetters(WidgetQueryTypeSignData, ["wallet"]);
