import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API WidgetQueryWallet](https://core.telegram.org/bots/api#widgetquerywallet) */
@Inspectable()
export class WidgetQueryWallet {
	constructor(public payload: TelegramObjects.TelegramWidgetQueryWallet) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Address of the wallet
	 */
	@Inspect()
	get address() {
		return this.payload.address;
	}

	/**
	 * Balance of the wallet, in the *smallest units* of the cryptocurrency, as a decimal number
	 */
	@Inspect()
	get amount() {
		return this.payload.amount;
	}

	/**
	 * *Optional*. Hex-encoded public key of the wallet; omitted if unknown
	 */
	@Inspect({ nullable: false })
	get publicKey() {
		return this.payload.public_key;
	}

	/**
	 * *Optional*. Base64-encoded serialized StateInit of the wallet contract; omitted if and only if *public\_key* is omitted
	 */
	@Inspect({ nullable: false })
	get stateInit() {
		return this.payload.state_init;
	}
}
