import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";
import { User } from "./user";

/** Full bot information returned by getMe (Bot API 10.5). */
@Inspectable()
export class BotFullInfo extends User {
	constructor(public payload: TelegramObjects.TelegramBotFullInfo) {
		super(payload);
	}

	/**
	 * `true`, if the bot can be invited to groups.
	 *
	 * Returned only in `getMe`.
	 */
	@Inspect({ compute: true, nullable: false })
	canJoinGroups() {
		return this.payload.can_join_groups;
	}

	/**
	 * `true`, if privacy mode is disabled for the bot.
	 *
	 * Returned only in `getMe`.
	 */
	@Inspect({ compute: true, nullable: false })
	canReadAllGroupMessages() {
		return this.payload.can_read_all_group_messages;
	}

	/**
	 * `true`, if the bot supports guest queries from chats it is not a member of.
	 *
	 * Returned only in `getMe`.
	 */
	@Inspect({ compute: true, nullable: false })
	supportsGuestQueries() {
		return this.payload.supports_guest_queries;
	}

	/**
	 * `true`, if the bot supports inline queries.
	 *
	 * Returned only in `getMe`.
	 */
	@Inspect({ compute: true, nullable: false })
	supportsInlineQueries() {
		return this.payload.supports_inline_queries;
	}

	/**
	 * `true`, if the bot can be connected to a Telegram Business account to receive its messages.
	 *
	 * Returned only in `getMe`.
	 */
	@Inspect({ compute: true, nullable: false })
	canConnectToBusiness() {
		return this.payload.can_connect_to_business;
	}

	/**
	 * `true`, if the bot allows users to create and delete topics in private chats.
	 *
	 * Returned only in `getMe`.
	 */
	@Inspect({ compute: true, nullable: false })
	allowsUsersToCreateTopics() {
		return this.payload.allows_users_to_create_topics;
	}

	/**
	 * `true`, if other bots can be created to be controlled by the bot.
	 *
	 * Returned only in `getMe`.
	 */
	@Inspect({ compute: true, nullable: false })
	canManageBots() {
		return this.payload.can_manage_bots;
	}

	/**
	 * `true`, if the bot supports join request queries and can be assigned to process them.
	 *
	 * Returned only in `getMe`.
	 */
	@Inspect({ compute: true, nullable: false })
	supportsJoinRequestQueries() {
		return this.payload.supports_join_request_queries;
	}

	/**
	 * *Optional*. If non-empty, the list of all [active usernames](https://telegram.org/blog/topics-in-groups-collectible-usernames#collectible-usernames) of the bot
	 */
	@Inspect({ nullable: false })
	get activeUsernames() {
		return this.payload.active_usernames;
	}

	/**
	 * *Optional*. Placeholder for inline queries, which is shown in the input field after the bot's username; omitted if the default placeholder is used
	 */
	@Inspect({ nullable: false })
	get inlineQueryPlaceholder() {
		return this.payload.inline_query_placeholder;
	}

	/**
	 * *True*, if the bot requests the location of the user with every inline query
	 */
	@Inspect()
	get needsInlineQueryLocation() {
		return this.payload.needs_inline_query_location;
	}

	/**
	 * *True*, if the bot has a main Web App
	 */
	@Inspect()
	get hasMainWebApp() {
		return this.payload.has_main_web_app;
	}

	/**
	 * *True*, if the bot has forum topic mode enabled in private chats
	 */
	@Inspect()
	get hasTopicsEnabled() {
		return this.payload.has_topics_enabled;
	}

	/**
	 * *True*, if topics in private chats with the bot are shown in a sidebar
	 */
	@Inspect()
	get hasTopicSidebar() {
		return this.payload.has_topic_sidebar;
	}
}
