import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { TonWalletCard } from "./ton-wallet-card";

/** [Telegram Bot API WidgetQueryTypeData](https://core.telegram.org/bots/api#widgetquerytypedata) */
@Inspectable()
export class WidgetQueryTypeData {
	constructor(public payload: TelegramObjects.TelegramWidgetQueryTypeData) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Type of the query, always “data”
	 */
	@Inspect()
	get type() {
		return this.payload.type;
	}

	/**
	 * *Optional*. TON wallet card of the user who sent the query, if it was sent to the bot along with the query
	 */
	@Inspect({ nullable: false })
	get walletCard() {
		return this.payload.wallet_card == null
			? undefined
			: new TonWalletCard(this.payload.wallet_card);
	}
}

memoizeGetters(WidgetQueryTypeData, ["walletCard"]);
