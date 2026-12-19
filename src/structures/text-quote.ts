import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

import { memoizeGetters } from "../utils";
import { MessageEntity } from "./message-entity";

/** This object contains information about the quoted part of a message that is replied to by the given message. */
@Inspectable()
export class TextQuote {
	constructor(public payload: TelegramObjects.TelegramTextQuote) {}

	/** [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag) */
	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/** Text of the quoted part of a message that is replied to by the given message */
	@Inspect()
	get text() {
		return this.payload.text;
	}

	/** Special entities that appear in the quote. Currently, only `bold`, `italic`, `underline`, `strikethrough`, `spoiler`, and `custom_emoji` entities are kept in quotes. */
	@Inspect({ nullable: false })
	get entities() {
		const { entities } = this.payload;

		if (!entities) {
			return undefined;
		}

		return entities.map((e) => new MessageEntity(e));
	}

	/** Approximate quote position in the original message in UTF-16 code units as specified by the sender */
	@Inspect()
	get position() {
		return this.payload.position;
	}

	/** `true`, if the quote was chosen manually by the message sender. Otherwise, the quote was added automatically by the server. */
	@Inspect({ compute: true, nullable: false })
	isManual() {
		return this.payload.is_manual;
	}

	/**
	 * *Optional*. Rich text of the quote if it was chosen from a [rich message](https://core.telegram.org/bots/api#richmessage). May contain only plain text, [RichTextBold](https://core.telegram.org/bots/api#richtextbold), [RichTextItalic](https://core.telegram.org/bots/api#richtextitalic), [RichTextUnderline](https://core.telegram.org/bots/api#richtextunderline), [RichTextStrikethrough](https://core.telegram.org/bots/api#richtextstrikethrough), [RichTextSpoiler](https://core.telegram.org/bots/api#richtextspoiler), [RichTextSubscript](https://core.telegram.org/bots/api#richtextsubscript), [RichTextSuperscript](https://core.telegram.org/bots/api#richtextsuperscript), [RichTextDateTime](https://core.telegram.org/bots/api#richtextdatetime), [RichTextCustomEmoji](https://core.telegram.org/bots/api#richtextcustomemoji), [RichTextMathematicalExpression](https://core.telegram.org/bots/api#richtextmathematicalexpression), and arrays of them.
	 */
	@Inspect({ nullable: false })
	get richTexts() {
		return this.payload.rich_texts;
	}
}

memoizeGetters(TextQuote, ["entities"]);
