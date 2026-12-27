import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API TonWalletTransfer](https://core.telegram.org/bots/api#tonwallettransfer) */
@Inspectable()
export class TonWalletTransfer {
	constructor(public payload: TelegramObjects.TelegramTonWalletTransfer) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Unique identifier of the transaction; may be empty if the transfer hasn't been sent yet
	 */
	@Inspect()
	get transactionId() {
		return this.payload.transaction_id;
	}

	/**
	 * Address of the transfer peer in the TON blockchain
	 */
	@Inspect()
	get peerAddress() {
		return this.payload.peer_address;
	}

	/**
	 * The amount of transferred cryptocurrency, in the *smallest units* of the cryptocurrency, as a decimal number; negative for outgoing transfers
	 */
	@Inspect()
	get amount() {
		return this.payload.amount;
	}

	/**
	 * *Optional*. Comment added to the transfer; omitted if the comment is encrypted
	 */
	@Inspect({ nullable: false })
	get comment() {
		return this.payload.comment;
	}
}
