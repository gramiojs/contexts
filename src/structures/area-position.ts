import type { TelegramObjects } from "@gramio/types";
import { Inspect, Inspectable } from "inspectable";

/** [Telegram Bot API AreaPosition](https://core.telegram.org/bots/api#areaposition) */
@Inspectable()
export class AreaPosition {
	constructor(public payload: TelegramObjects.TelegramAreaPosition) {}

	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}

	/**
	 * The abscissa of the area's center, as a percentage of the media or the card width
	 */
	@Inspect()
	get xPercentage() {
		return this.payload.x_percentage;
	}

	/**
	 * The ordinate of the area's center, as a percentage of the media or the card height
	 */
	@Inspect()
	get yPercentage() {
		return this.payload.y_percentage;
	}

	/**
	 * The width of the area's rectangle, as a percentage of the media or the card width
	 */
	@Inspect()
	get widthPercentage() {
		return this.payload.width_percentage;
	}

	/**
	 * The height of the area's rectangle, as a percentage of the media or the card height
	 */
	@Inspect()
	get heightPercentage() {
		return this.payload.height_percentage;
	}

	/**
	 * The clockwise rotation angle of the rectangle, in degrees; 0-360
	 */
	@Inspect()
	get rotationAngle() {
		return this.payload.rotation_angle;
	}

	/**
	 * The radius of the rectangle corner rounding, as a percentage of the media or the card width
	 */
	@Inspect()
	get cornerRadiusPercentage() {
		return this.payload.corner_radius_percentage;
	}
}
