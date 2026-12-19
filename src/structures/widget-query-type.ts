import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { TonWalletCard } from "./ton-wallet-card";
import { WidgetQueryWallet } from "./widget-query-wallet";

/** [Telegram Bot API WidgetQueryType](https://core.telegram.org/bots/api#widgetquerytype) */
@Inspectable()
export class WidgetQueryType {
	constructor(public payload: TelegramObjects.TelegramWidgetQueryType) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Discriminator: data, sign_data, or sent_transaction.
	 */
	@Inspect({ nullable: false })
	get type() {
		return "type" in this.payload ? this.payload.type : undefined;
	}

	/**
	 * *Optional*. TON wallet card of the user who sent the query, if it was sent to the bot along with the query
	 */
	@Inspect({ nullable: false })
	get walletCard() {
		const value =
			"wallet_card" in this.payload ? this.payload.wallet_card : undefined;
		return value == null ? undefined : new TonWalletCard(value);
	}

	/**
	 * The wallet from which the transaction was sent
	 */
	@Inspect({ nullable: false })
	get wallet() {
		const value = "wallet" in this.payload ? this.payload.wallet : undefined;
		return value == null ? undefined : new WidgetQueryWallet(value);
	}

	/**
	 * JSON-serialized signed data
	 */
	@Inspect({ nullable: false })
	get signData() {
		return "sign_data" in this.payload ? this.payload.sign_data : undefined;
	}

	/**
	 * Value of *msg\_hash* of the transaction
	 */
	@Inspect({ nullable: false })
	get msgHash() {
		return "msg_hash" in this.payload ? this.payload.msg_hash : undefined;
	}
}

memoizeGetters(WidgetQueryType, ["walletCard", "wallet"]);
