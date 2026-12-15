import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { PropertyValues } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import timeTableImage from "../../assets/timetable_250.svg";

const RotateMode = {
  DAY: 0,
  NOON: 1,
  EVENING: 2,
  NIGHT: 3,
} as const;

type RotateMode = (typeof RotateMode)[keyof typeof RotateMode];

type TimeTableRotation = {
  startHour: number;
  rotateMode: RotateMode;
};

// Sorted by startHour descending so the first match is the active rule.
const rotationRules: TimeTableRotation[] = [
  { startHour: 19, rotateMode: RotateMode.NIGHT },
  { startHour: 16, rotateMode: RotateMode.EVENING },
  { startHour: 10, rotateMode: RotateMode.NOON },
  { startHour: 7, rotateMode: RotateMode.DAY },
  { startHour: 0, rotateMode: RotateMode.NIGHT },
];

export const rotateModeAt = (hour: number): RotateMode =>
  rotationRules.find((rule) => rule.startHour <= hour)?.rotateMode ??
  RotateMode.NIGHT;

/** Time for the dial to turn from its old angle to the first overshoot. */
const TURN_MS = 350;
/** Time for each half swing between two peaks. */
const SWING_MS = 170;
/**
 * Peaks of the swing, in degrees past the target. The dial overshoots to ~100°
 * of a 90° turn, then sways back and forth with a shrinking arc until it stops.
 */
const SWING_PEAKS = [10, -6, 3.5, -2, 1, 0];
const SWING_DURATION_MS = TURN_MS + (SWING_PEAKS.length - 1) * SWING_MS;

/** Keyframes for one turn from `from` to `to` degrees, ending in the swing. */
const swingKeyframes = (from: number, to: number): Keyframe[] => [
  { transform: `rotate(${from}deg)`, easing: "ease-in" },
  ...SWING_PEAKS.map((peak, i) => ({
    transform: `rotate(${to + peak}deg)`,
    offset: (TURN_MS + i * SWING_MS) / SWING_DURATION_MS,
    easing: "ease-in-out",
  })),
];

@customElement("time-table")
export class TimeTable extends LitElement {
  static override styles = css`
    /* A 125px box whose top-left corner is the dial's centre. Only the
       bottom-right quarter of the dial shows; the rest is clipped. */
    :host {
      display: block;
      position: relative;
      width: 125px;
      height: 125px;
      overflow: hidden;
    }
    img {
      position: absolute;
      top: -125px;
      left: -125px;
    }
  `;

  @property({ type: Number }) currentHour = 0;

  /**
   * Accumulated angle in degrees. It only ever grows, so crossing a boundary
   * always turns the dial clockwise (NIGHT → DAY goes 270° → 360°, not back to 0°).
   */
  private rotation?: number;
  private previousRotation?: number;
  private swing?: Animation;

  override willUpdate(changed: PropertyValues<this>) {
    if (!changed.has("currentHour")) return;
    const target = rotateModeAt(this.currentHour) * 90;
    this.previousRotation = this.rotation;
    this.rotation =
      this.rotation === undefined
        ? target
        : this.rotation + ((((target - this.rotation) % 360) + 360) % 360);
  }

  override updated(changed: PropertyValues<this>) {
    const from = this.previousRotation;
    const to = this.rotation;
    if (!changed.has("currentHour") || from === undefined || to === undefined || from === to) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    this.swing?.cancel();
    this.swing = this.renderRoot
      .querySelector("img")
      ?.animate(swingKeyframes(from, to), SWING_DURATION_MS);
  }

  override render() {
    const imgStyle = { transform: `rotate(${this.rotation}deg)` };

    return html`
      <img
        src=${timeTableImage}
        width="250"
        height="250"
        alt="time table"
        style=${styleMap(imgStyle)}
      />
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "time-table": TimeTable;
  }
}
