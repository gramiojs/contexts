import type {
	APIMethodParams,
	APIMethodReturn,
	APIMethods,
	TelegramInputMedia,
	TelegramObjects,
	TelegramParams,
	TelegramResponseParameters,
	TelegramUpdate,
} from "@gramio/types";

import type * as Contexts from "./contexts/index";
import type { RichStringLike } from "./utils";
import type * as Attachments from "./structures/attachments/index";

/** Helper to detect if a type is 'any' */
export type IsAny<T> = 0 extends 1 & T ? true : false;

interface Suppress<IsSuppressed extends boolean | undefined = undefined> {
	/**
	 * Pass `true` if you want to suppress throwing errors of this method.
	 *
	 * **But this does not undo getting into the `onResponseError` hook**.
	 *
	 * @example
	 * ```ts
	 * const response = await bot.api.sendMessage({
	 * 		suppress: true,
	 * 		chat_id: "@not_found",
	 * 		text: "Suppressed method"
	 * });
	 *
	 * if(response instanceof TelegramError) console.error("sendMessage returns an error...")
	 * else console.log("Message has been sent successfully");
	 * ```
	 *
	 * */
	suppress?: IsSuppressed;
}

type SuppressedParams<
	Method extends keyof APIMethods,
	IsSuppressed extends boolean | undefined = undefined,
> = APIMethodParams<Method> & Suppress<IsSuppressed>;

interface TelegramError<T extends keyof APIMethods> extends Error {
	method: T;
	params: APIMethodParams<T>;
	code: number;
	payload?: TelegramResponseParameters;
}

type SuppressedReturn<
	Method extends keyof APIMethods,
	IsSuppressed extends boolean | undefined = undefined,
> = true extends IsSuppressed
	? TelegramError<Method> | APIMethodReturn<Method>
	: APIMethodReturn<Method>;

type SuppressedAPIMethods<Methods extends keyof APIMethods = keyof APIMethods> =
	{
		[APIMethod in Methods]: APIMethodParams<APIMethod> extends undefined
			? <IsSuppressed extends boolean | undefined = undefined>(
					params?: Suppress<IsSuppressed>,
				) => Promise<SuppressedReturn<APIMethod, IsSuppressed>>
			: undefined extends APIMethodParams<APIMethod>
				? <IsSuppressed extends boolean | undefined = undefined>(
						params?: SuppressedParams<APIMethod, IsSuppressed>,
					) => Promise<SuppressedReturn<APIMethod, IsSuppressed>>
				: <IsSuppressed extends boolean | undefined = undefined>(
						params: SuppressedParams<APIMethod, IsSuppressed>,
					) => Promise<SuppressedReturn<APIMethod, IsSuppressed>>;
	};

/**
 * A lazy, `Response`-like handle for a file download (returned by
 * `bot.downloadFile` / `context.download`). It is a `PromiseLike<ArrayBuffer>` —
 * so `await`ing it yields the bytes — plus readers mirroring the web `Response`.
 *
 * (Structural mirror of `TelegramFileDownload` from `@gramio/files`; declared here
 * so `@gramio/contexts` stays dependency-free.)
 */
export interface FileDownload extends PromiseLike<ArrayBuffer> {
	/** `getFile` metadata — does not read the body. */
	info(): Promise<TelegramObjects.TelegramFile>;
	/** The whole file as an `ArrayBuffer`. */
	arrayBuffer(): Promise<ArrayBuffer>;
	/** The whole file as a `Uint8Array`. */
	bytes(): Promise<Uint8Array>;
	/** The whole file as a `Blob`. */
	blob(): Promise<Blob>;
	/** The file decoded as UTF-8 text. */
	text(): Promise<string>;
	/** The file parsed as JSON. */
	json<T = unknown>(): Promise<T>;
	/** A web `ReadableStream` of the file. */
	stream(): Promise<ReadableStream<Uint8Array>>;
	/** Save the file to `path` and return it. */
	toFile(path: string): Promise<string>;
	/** A download URL. Contains the bot token by default; token-less only when `files.baseURL` is set. */
	link(): Promise<string>;
}

/** The required object that the contexts are based on */
export interface BotLike {
	// biome-ignore lint/complexity/noBannedTypes: <explanation>
	__Derives: Record<UpdateName | "global", {}>;
	api: SuppressedAPIMethods;
	downloadFile(
		attachment:
			| Attachments.Attachment
			| {
					file_id: string;
			  }
			| string,
	): FileDownload;
	downloadFile(
		attachment:
			| Attachments.Attachment
			| {
					file_id: string;
			  }
			| string,
		path: string,
	): Promise<string>;
}

export type GetDerives<
	Bot extends BotLike,
	Event extends keyof ContextsMapping<Bot>,
> =
	IsAny<Bot["__Derives"]> extends true
		? {}
		: Bot["__Derives"]["global"] & Bot["__Derives"][Event];

export type MessageContextWithRequiredFrom<Bot extends BotLike> = Constructor<
	InstanceType<Contexts.MessageContext<Bot>> &
		Require<InstanceType<Contexts.MessageContext<Bot>>, "from">
>;

/** Mapping events to their contexts */
export type ContextsMapping<Bot extends BotLike> = {
	paid_messages_waived: Contexts.PaidMessagesWaivedContext<Bot>;
	ton_wallet_transfer: Contexts.TonWalletTransferContext<Bot>;
	shared_widget_query: Contexts.SharedWidgetQueryContext<Bot>;
	widget_query: Contexts.WidgetQueryContext<Bot>;
	callback_query: Contexts.CallbackQueryContext<Bot>;
	chat_join_request: Contexts.ChatJoinRequestContext<Bot>;
	chat_member: Contexts.ChatMemberContext<Bot>;
	my_chat_member: Contexts.ChatMemberContext<Bot>;
	chosen_inline_result: Contexts.ChosenInlineResultContext<Bot>;
	delete_chat_photo: Contexts.DeleteChatPhotoContext<Bot>;
	group_chat_created: Contexts.GroupChatCreatedContext<Bot>;
	inline_query: Contexts.InlineQueryContext<Bot>;
	invoice: Contexts.InvoiceContext<Bot>;
	left_chat_member: Contexts.LeftChatMemberContext<Bot>;
	location: Contexts.LocationContext<Bot>;
	managed_bot: Contexts.ManagedBotContext<Bot>;
	managed_bot_created: Contexts.ManagedBotCreatedContext<Bot>;
	community_chat_added: Contexts.CommunityChatAddedContext<Bot>;
	community_chat_joined: Contexts.CommunityChatJoinedContext<Bot>;
	community_chat_removed: Contexts.CommunityChatRemovedContext<Bot>;
	stopped_message_generation: Contexts.MessageGenerationStoppedContext<Bot>;
	message_auto_delete_timer_changed: Contexts.MessageAutoDeleteTimerChangedContext<Bot>;
	message: MessageContextWithRequiredFrom<Bot>;
	channel_post: Contexts.MessageContext<Bot>;
	edited_message: MessageContextWithRequiredFrom<Bot>;
	edited_channel_post: MessageContextWithRequiredFrom<Bot>;
	business_message: MessageContextWithRequiredFrom<Bot>;
	edited_business_message: MessageContextWithRequiredFrom<Bot>;
	guest_message: MessageContextWithRequiredFrom<Bot>;
	deleted_business_messages: Contexts.BusinessMessagesDeletedContext<Bot>;
	business_connection: Contexts.BusinessConnectionContext<Bot>;
	migrate_from_chat_id: Contexts.MigrateFromChatIdContext<Bot>;
	migrate_to_chat_id: Contexts.MigrateToChatIdContext<Bot>;
	new_chat_members: Contexts.NewChatMembersContext<Bot>;
	new_chat_photo: Contexts.NewChatPhotoContext<Bot>;
	new_chat_title: Contexts.NewChatTitleContext<Bot>;
	passport_data: Contexts.PassportDataContext<Bot>;
	pinned_message: Contexts.PinnedMessageContext<Bot>;
	poll_answer: Contexts.PollAnswerContext<Bot>;
	poll_option_added: Contexts.PollOptionAddedContext<Bot>;
	poll_option_deleted: Contexts.PollOptionDeletedContext<Bot>;
	poll: Contexts.PollContext<Bot>;
	pre_checkout_query: Contexts.PreCheckoutQueryContext<Bot>;
	proximity_alert_triggered: Contexts.ProximityAlertTriggeredContext<Bot>;
	write_access_allowed: Contexts.WriteAccessAllowedContext<Bot>;
	boost_added: Contexts.BoostAddedContext<Bot>;
	chat_background_set: Contexts.ChatBackgroundSetContext<Bot>;
	checklist_tasks_done: Contexts.ChecklistTasksDoneContext<Bot>;
	checklist_tasks_added: Contexts.ChecklistTasksAddedContext<Bot>;
	direct_message_price_changed: Contexts.DirectMessagePriceChangedContext<Bot>;
	suggested_post_approved: Contexts.SuggestedPostApprovedContext<Bot>;
	suggested_post_approval_failed: Contexts.SuggestedPostApprovalFailedContext<Bot>;
	suggested_post_declined: Contexts.SuggestedPostDeclinedContext<Bot>;
	suggested_post_paid: Contexts.SuggestedPostPaidContext<Bot>;
	suggested_post_refunded: Contexts.SuggestedPostRefundedContext<Bot>;
	forum_topic_created: Contexts.ForumTopicCreatedContext<Bot>;
	forum_topic_edited: Contexts.ForumTopicEditedContext<Bot>;
	forum_topic_closed: Contexts.ForumTopicClosedContext<Bot>;
	forum_topic_reopened: Contexts.ForumTopicReopenedContext<Bot>;
	general_forum_topic_hidden: Contexts.GeneralForumTopicHiddenContext<Bot>;
	general_forum_topic_unhidden: Contexts.GeneralForumTopicUnhiddenContext<Bot>;
	shipping_query: Contexts.ShippingQueryContext<Bot>;
	subscription: Contexts.SubscriptionContext<Bot>;
	successful_payment: Contexts.SuccessfulPaymentContext<Bot>;
	refunded_payment: Contexts.RefundedPaymentContext<Bot>;
	users_shared: Contexts.UsersSharedContext<Bot>;
	chat_shared: Contexts.ChatSharedContext<Bot>;
	gift: Contexts.GiftContext<Bot>;
	gift_upgrade_sent: Contexts.GiftUpgradeSentContext<Bot>;
	unique_gift: Contexts.UniqueGiftContext<Bot>;
	chat_owner_left: Contexts.ChatOwnerLeftContext<Bot>;
	chat_owner_changed: Contexts.ChatOwnerChangedContext<Bot>;
	paid_message_price_changed: Contexts.PaidMessagePriceChangedContext<Bot>;
	video_chat_ended: Contexts.VideoChatEndedContext<Bot>;
	video_chat_participants_invited: Contexts.VideoChatParticipantsInvitedContext<Bot>;
	video_chat_scheduled: Contexts.VideoChatScheduledContext<Bot>;
	video_chat_started: Contexts.VideoChatStartedContext<Bot>;
	web_app_data: Contexts.WebAppDataContext<Bot>;
	service_message: Contexts.MessageContext<Bot>;
	message_reaction: Contexts.MessageReactionContext<Bot>;
	message_reaction_count: Contexts.MessageReactionCountContext<Bot>;
	chat_boost: Contexts.ChatBoostContext<Bot>;
	removed_chat_boost: Contexts.RemovedChatBoostContext<Bot>;
	giveaway_created: Contexts.GiveawayCreatedContext<Bot>;
	giveaway_completed: Contexts.GiveawayCompletedContext<Bot>;
	giveaway_winners: Contexts.GiveawayWinnersContext<Bot>;
	purchased_paid_media: Contexts.PaidMediaPurchasedContext<Bot>;
};

/**
 * Type util to get type of Context
 *
 * @example
 * ```ts
 * type Message = ContextType<Bot, "message">;
 * ```
 *
 *  */
export type ContextType<
	Bot extends BotLike,
	Name extends keyof ContextsMapping<Bot>,
> = InstanceType<ContextsMapping<Bot>[Name]> & GetDerives<Bot, Name>;

/** Union type of MessageEvent names */
export type MessageEventName =
	| "paid_messages_waived"
	| "ton_wallet_transfer"
	| "new_chat_members"
	| "left_chat_member"
	| "new_chat_title"
	| "new_chat_photo"
	| "delete_chat_photo"
	| "group_chat_created"
	| "message_auto_delete_timer_changed"
	| "migrate_to_chat_id"
	| "migrate_from_chat_id"
	| "pinned_message"
	| "invoice"
	| "successful_payment"
	| "refunded_payment"
	| "users_shared"
	| "chat_shared"
	| "gift"
	| "gift_upgrade_sent"
	| "unique_gift"
	| "chat_owner_left"
	| "chat_owner_changed"
	| "paid_message_price_changed"
	| "proximity_alert_triggered"
	| "write_access_allowed"
	| "forum_topic_created"
	| "forum_topic_edited"
	| "forum_topic_closed"
	| "forum_topic_reopened"
	| "general_forum_topic_hidden"
	| "general_forum_topic_unhidden"
	| "video_chat_scheduled"
	| "video_chat_started"
	| "video_chat_ended"
	| "video_chat_participants_invited"
	| "web_app_data"
	| "location"
	| "passport_data"
	| "giveaway_created"
	| "giveaway_completed"
	| "giveaway_winners"
	| "boost_added"
	| "chat_background_set"
	| "checklist_tasks_done"
	| "checklist_tasks_added"
	| "direct_message_price_changed"
	| "suggested_post_approved"
	| "suggested_post_approval_failed"
	| "suggested_post_declined"
	| "suggested_post_paid"
	| "suggested_post_refunded"
	| "managed_bot_created"
	| "community_chat_added"
	| "community_chat_joined"
	| "community_chat_removed"
	| "poll_option_added"
	| "poll_option_deleted";
// | "removed_chat_boost";

/** Custom Event Name */
export type CustomEventName = "service_message";
/** Union type of Update names */
export type UpdateName =
	| Exclude<keyof TelegramUpdate, "update_id">
	| MessageEventName
	| CustomEventName;

/** Type helper to join union type */
export type JoinUnion<T> = T extends infer U
	? // biome-ignore lint/suspicious/noExplicitAny: <explanation>
		U extends any
		? // biome-ignore lint/suspicious/noExplicitAny: <explanation>
			Record<string, any> & U
		: never
	: never;

/** Type helper to add array and non-array type */
export type MaybeArray<T> = T | T[];

/** Union type of attachments type */
export type AttachmentType =
	| TelegramInputMedia["type"]
	| "sticker"
	| "video_note"
	| "voice"
	| "contact"
	| "poll"
	| "venue"
	| "location"
	| "story";

/** Permits `string` but gives hints */
export type SoftString<S extends string> = (string & {}) | S;

/** Like `Required<T>` but for specified keys of `T` */
export type Require<O, K extends keyof O> = { [P in K]-?: NonNullable<O[P]> };

/** Type helper constructor */
// biome-ignore lint/complexity/noBannedTypes: <explanation>
// biome-ignore lint/suspicious/noExplicitAny: <explanation>
export type Constructor<T = {}> = new (...args: any[]) => T;

/** Like `Require<O, K>` but it sets `V` as the value for `K` values */
export type RequireValue<O, K extends keyof O, V> = Omit<O, K> & {
	[P in K]-?: V;
};

/** Make some keys optional */
export type Optional<T, K extends keyof T> =
	/** We pick every field but `K` and leave them as is */
	Pick<
		T,
		Exclude<keyof T, K>
	> /** Then, we take our `K` fields and mark them as optional */ & {
		[P in K]?: T[P];
	} /** Lastly, we add `[key: string]: any;` */ /** Lastly, we add `[key: string]: any;` */ & {
		// // biome-ignore lint/suspicious/noExplicitAny: <explanation>
		// [key: string]: any;
	};

/** Type util to make chat_id optional and add type property */
type id<T, I extends { chat_id?: string | number }> = { type: T } & Optional<
	I,
	"chat_id"
>;

/** This type represent SendAnimationParams and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendAnimation = id<
	"animation",
	TelegramParams.SendAnimationParams
>;
/** This type represent SendAudioParams and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendAudio = id<"audio", TelegramParams.SendAudioParams>;
/** This type represent SendDocumentParams and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendDocument = id<"document", TelegramParams.SendDocumentParams>;
/** This type represent SendPhotoParams and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendPhoto = id<"photo", TelegramParams.SendPhotoParams>;
/** This type represent SendStickerParams and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendSticker = id<"sticker", TelegramParams.SendStickerParams>;
/** This type represent SendVideoParams and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendVideo = id<"video", TelegramParams.SendVideoParams>;
/** This type represent SendVideoNoteParams and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendVideoNote = id<
	"video_note",
	TelegramParams.SendVideoNoteParams
>;
/** This type represent SendVoiceParams and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendVoice = id<"voice", TelegramParams.SendVoiceParams>;

/** This Union type represent a media that can be sended and used by {@link Contexts.MessageContext.sendMedia} */
export type tSendMethods =
	| tSendAnimation
	| tSendAudio
	| tSendDocument
	| tSendPhoto
	| tSendSticker
	| tSendVideo
	| tSendVideoNote
	| tSendVoice;

/** Enum of ChatType property */
export enum ChatType {
	Private = "private",
	Group = "group",
	Supergroup = "supergroup",
	Channel = "channel",
}

/** Enum of PollType property */
export enum PollType {
	Regular = "regular",
	Quiz = "quiz",
}

/** Mapping attachments type to their structures */
export interface AttachmentsMapping {
	animation: Attachments.AnimationAttachment;
	audio: Attachments.AudioAttachment;
	contact: Attachments.ContactAttachment;
	document: Attachments.DocumentAttachment;
	live_photo: Attachments.LivePhotoAttachment;
	location: Attachments.LocationAttachment;
	photo: Attachments.PhotoAttachment;
	poll: Attachments.PollAttachment;
	sticker: Attachments.StickerAttachment;
	story: Attachments.StoryAttachment;
	venue: Attachments.VenueAttachment;
	video_note: Attachments.VideoNoteAttachment;
	video: Attachments.VideoAttachment;
	voice: Attachments.VoiceAttachment;
}

/** A chunk of text for streaming via sendMessageDraft */
export type MessageDraftPiece =
	| string
	| {
			/** Optional draft identifier to control message splitting */
			draft_id?: number;
			/** The text content of this chunk */
			text: string;
			/** Optional entities for this chunk (offsets relative to entire stream) */
			entities?: TelegramObjects.TelegramMessageEntity[];
	  };

/** A chunk appendable to a Markdown rich-message draft — a `@gramio/format` `RichString` or raw rich-markdown. */
export type RichChunk = string | RichStringLike;

/** Options for {@link Contexts.MessageContext.streamRichMessage | streamRichMessage} */
export interface StreamRichMessageOptions {
	/**
	 * Draft identifier (must be non-zero). Updates to the same id are animated by Telegram.
	 * Defaults to an internal per-stream counter, so concurrent streams don't collide.
	 */
	draftId?: number;
	/** Minimum milliseconds between draft (preview) updates. Defaults to `1000`. */
	throttle?: number;
	/** Rich options applied to every preview update **and** the final message. */
	richOptions?: Pick<
		TelegramObjects.TelegramInputRichMessage,
		"is_rtl" | "skip_entity_detection"
	>;
	/** Extra params for `sendRichMessageDraft` (preview) calls. */
	draftParams?: Optional<
		TelegramParams.SendRichMessageDraftParams,
		"chat_id" | "draft_id" | "rich_message"
	>;
	/** Extra params for the finalizing `sendRichMessage` call (e.g. `reply_markup`, `reply_parameters`). */
	messageParams?: Optional<
		TelegramParams.SendRichMessageParams,
		"chat_id" | "rich_message"
	>;
	/** AbortSignal to cancel streaming — disposing an aborted draft skips finalization. */
	signal?: AbortSignal;
}

/** Options for SendMixin.streamMessage */
export interface StreamMessageOptions {
	/** Offset added to draft IDs. Defaults to 256 * updateId */
	draftIdOffset?: number;
	/** Extra params for sendMessageDraft calls (e.g. parse_mode) */
	draftParams?: Omit<
		TelegramParams.SendMessageDraftParams,
		"chat_id" | "draft_id" | "text" | "entities"
	>;
	/** Extra params for sendMessage calls (e.g. reply_markup) */
	messageParams?: Optional<
		TelegramParams.SendMessageParams,
		"chat_id" | "text" | "entities"
	>;
	/**
	 * Minimum milliseconds between draft (preview) updates — used by the `await using` handle form
	 * (`streamMessage()`). Defaults to `1000`. Ignored by the iterable form, which paces itself.
	 */
	throttle?: number;
	/** AbortSignal to cancel streaming */
	signal?: AbortSignal;
}

/** A piece appendable to a {@link Contexts.MessageContext.streamMessage | message draft} handle — text + optional entities (a `FormattableString` fits). */
export type MessageDraftAppend =
	| string
	| {
			text: string;
			entities?: TelegramObjects.TelegramMessageEntity[];
	  };

/** Enum of EntityType property */
export enum EntityType {
	Mention = "mention",
	Hashtag = "hashtag",
	Cashtag = "cashtag",
	BotCommand = "bot_command",
	Url = "url",
	Email = "email",
	PhoneNumber = "phone_number",
	Bold = "bold",
	Italic = "italic",
	Underline = "underline",
	Strikethrough = "strikethrough",
	Code = "code",
	Pre = "pre",
	TextLink = "text_link",
	TextMention = "text_mention",
}
