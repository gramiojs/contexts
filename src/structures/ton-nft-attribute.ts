import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API TonNftAttribute](https://core.telegram.org/bots/api#tonnftattribute) */
@Inspectable()
export class TonNftAttribute {
	constructor(public payload: TelegramObjects.TelegramTonNftAttribute) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * Trait type of the attribute
	 */
	@Inspect()
	get traitType() {
		return this.payload.trait_type;
	}

	/**
	 * Value of the attribute
	 */
	@Inspect()
	get value() {
		return this.payload.value;
	}
}
