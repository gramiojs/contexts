import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { memoizeGetters } from "../utils";
import { TonNftAttribute } from "./ton-nft-attribute";
import { UniqueGift } from "./unique-gift";

/** [Telegram Bot API TonNft](https://core.telegram.org/bots/api#tonnft) */
@Inspectable()
export class TonNft {
	constructor(public payload: TelegramObjects.TelegramTonNft) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Address of the NFT
	 */
	@Inspect()
	get address() {
		return this.payload.address;
	}

	/**
	 * *Optional*. Address of the collection to which the NFT belongs; omitted if unknown
	 */
	@Inspect({ nullable: false })
	get collectionAddress() {
		return this.payload.collection_address;
	}

	/**
	 * Index of the NFT among all NFTs from the collection as a decimal number
	 */
	@Inspect()
	get index() {
		return this.payload.index;
	}

	/**
	 * Name of the NFT
	 */
	@Inspect()
	get name() {
		return this.payload.name;
	}

	/**
	 * Description of the NFT
	 */
	@Inspect()
	get description() {
		return this.payload.description;
	}

	/**
	 * *Optional*. Attributes of the NFT
	 */
	@Inspect({ nullable: false })
	get attributes() {
		return this.payload.attributes?.map((value) => new TonNftAttribute(value));
	}

	/**
	 * *Optional*. The unique gift corresponding to the NFT
	 */
	@Inspect({ nullable: false })
	get gift() {
		return this.payload.gift == null
			? undefined
			: new UniqueGift(this.payload.gift);
	}
}

memoizeGetters(TonNft, ["attributes", "gift"]);
