import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { AreaPosition } from "./area-position";
import { TonNft } from "./ton-nft";

/** [Telegram Bot API TonWalletCardSticker](https://core.telegram.org/bots/api#tonwalletcardsticker) */
@Inspectable()
export class TonWalletCardSticker {
	constructor(public payload: TelegramObjects.TelegramTonWalletCardSticker) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Position of the sticker on the card
	 */
	@Inspect()
	get position() {
		return new AreaPosition(this.payload.position);
	}

	/**
	 * The NFT shown as the sticker
	 */
	@Inspect()
	get nft() {
		return new TonNft(this.payload.nft);
	}
}

memoizeGetters(TonWalletCardSticker, ["position", "nft"]);
