import type { TelegramObjects, TelegramParams } from "@gramio/types";
import { inspectable } from "inspectable";
import { SharedWidgetQuery } from "../structures/shared-widget-query";
import type { BotLike, Constructor, Optional } from "../types";
import { applyMixins } from "../utils";
import { Context } from "./context";
import { CloneMixin } from "./mixins/index";

interface SharedWidgetQueryContextOptions<Bot extends BotLike> {
	bot: Bot;
	update: TelegramObjects.TelegramUpdate;
	payload: TelegramObjects.TelegramSharedWidgetQuery;
	updateId: number;
}

/** A query from a forwarded shared widget. */
class SharedWidgetQueryContext<Bot extends BotLike> extends Context<Bot> {
	payload: TelegramObjects.TelegramSharedWidgetQuery;
	constructor(options: SharedWidgetQueryContextOptions<Bot>) {
		super({
			bot: options.bot,
			update: options.update,
			updateId: options.updateId,
			updateType: "shared_widget_query",
		});
		this.payload = options.payload;
	}
	get senderId() {
		return this.from.id;
	}

	/** Answers the query without inferring a chat destination. */
	answer(data?: TelegramParams.AnswerWidgetQueryParams["data"]) {
		return this.bot.api.answerWidgetQuery({ widget_query_id: this.id, data });
	}
	answerWidgetQuery(
		params: Optional<
			TelegramParams.AnswerWidgetQueryParams,
			"widget_query_id"
		> = {},
	) {
		return this.bot.api.answerWidgetQuery({
			widget_query_id: this.id,
			...params,
		});
	}
	/** Updates public data of the shared widget. */
	editSharedWidgetData(
		publicData: string,
		params: Optional<
			TelegramParams.EditSharedWidgetDataParams,
			"widget_id" | "public_data"
		> = {},
	) {
		return this.bot.api.editSharedWidgetData({
			widget_id: this.widgetId,
			public_data: publicData,
			...params,
		});
	}
}

interface SharedWidgetQueryContext<Bot extends BotLike>
	extends Constructor<SharedWidgetQueryContext<Bot>>,
		SharedWidgetQuery,
		CloneMixin<
			Bot,
			SharedWidgetQueryContext<Bot>,
			SharedWidgetQueryContextOptions<Bot>
		> {}
applyMixins(SharedWidgetQueryContext, [SharedWidgetQuery, CloneMixin]);
inspectable(SharedWidgetQueryContext, {
	serialize(context) {
		return {
			id: context.id,
			from: context.from,
			type: context.type,
			data: context.data,
			widgetId: context.widgetId,
		};
	},
});
export { SharedWidgetQueryContext };
