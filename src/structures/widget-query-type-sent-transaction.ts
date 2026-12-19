import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { WidgetQueryWallet } from "./widget-query-wallet";

/** [Telegram Bot API WidgetQueryTypeSentTransaction](https://core.telegram.org/bots/api#widgetquerytypesenttransaction) */
@Inspectable()
export class WidgetQueryTypeSentTransaction {
	constructor(
		public payload: TelegramObjects.TelegramWidgetQueryTypeSentTransaction,
	) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Type of the query, always “sent\_transaction”
	 */
	@Inspect()
	get type() {
		return this.payload.type;
	}

	/**
	 * The wallet from which the transaction was sent
	 */
	@Inspect()
	get wallet() {
		return new WidgetQueryWallet(this.payload.wallet);
	}

	/**
	 * Value of *msg\_hash* of the transaction
	 */
	@Inspect()
	get msgHash() {
		return this.payload.msg_hash;
	}
}

memoizeGetters(WidgetQueryTypeSentTransaction, ["wallet"]);
