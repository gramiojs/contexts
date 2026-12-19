import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { TonWalletCardSticker } from "./ton-wallet-card-sticker";

/** [Telegram Bot API TonWalletCard](https://core.telegram.org/bots/api#tonwalletcard) */
@Inspectable()
export class TonWalletCard {
	constructor(public payload: TelegramObjects.TelegramTonWalletCard) {}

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
	 * Stickers placed on the card
	 */
	@Inspect()
	get stickers() {
		return this.payload.stickers.map(
			(value) => new TonWalletCardSticker(value),
		);
	}

	/**
	 * *Optional*. Address of the NFT of one of the stickers, whose colors must be used for the card background; omitted if the default background must be used
	 */
	@Inspect({ nullable: false })
	get backgroundNftAddress() {
		return this.payload.background_nft_address;
	}
}

memoizeGetters(TonWalletCard, ["stickers"]);
