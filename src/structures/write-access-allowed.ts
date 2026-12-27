import { memoizeGetters } from "../utils";
import { User } from "./user";
import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** This object represents a service message about a user allowing a bot added to the attachment menu to write messages. Currently holds no information. */
@Inspectable()
export class WriteAccessAllowed {
	constructor(public payload: TelegramObjects.TelegramWriteAccessAllowed) {}

	/** [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag) */
	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/** `true`, if the access was granted after the user accepted an explicit request from a Web App sent by the method requestWriteAccess */
	@Inspect({ nullable: false })
	get fromRequest() {
		return this.payload.from_request;
	}

	/** Name of the Web App which was launched from a link */
	@Inspect({ nullable: false })
	get webAppName() {
		return this.payload.web_app_name;
	}

	/** `true`, if the access was granted when the bot was added to the attachment or side menu */
	@Inspect({ nullable: false })
	get fromAttachmentMenu() {
		return this.payload.web_app_name;
	}

	/**
	 * *Optional*. The owner of the bot, if the access was granted when the owner invited the user to the private chat with the bot. Bot owners can invite up to 10 users at once by pressing the link `https://t.me/botinvite/<bot_username>`.
	 */
	@Inspect({ nullable: false })
	get inviter() {
		return this.payload.inviter == null
			? undefined
			: new User(this.payload.inviter);
	}
}

memoizeGetters(WriteAccessAllowed, ["inviter"]);
