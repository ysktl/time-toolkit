import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { PropertyValues } from "lit";
import { classMap } from "lit/directives/class-map.js";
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

@customElement("time-table")
export class TimeTable extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
    }
    .time-table-style {
      display: inline-block;
      position: absolute;
      top: -125px;
      left: -125px;
      width: 100%;
    }
    img {
      /* Overshoots to ~120° of each 90° turn, then settles back. */
      transition: transform 1s cubic-bezier(0.45, 2.22, 0.3, 1);
    }
    @media (prefers-reduced-motion: reduce) {
      img {
        transition: none;
      }
    }
  `;

  @property({ type: Number }) currentHour = 0;

  /**
   * Accumulated angle in degrees. It only ever grows, so crossing a boundary
   * always turns the dial clockwise (NIGHT → DAY goes 270° → 360°, not back to 0°).
   */
  private rotation?: number;

  override willUpdate(changed: PropertyValues<this>) {
    if (!changed.has("currentHour")) return;
    const target = rotateModeAt(this.currentHour) * 90;
    this.rotation =
      this.rotation === undefined
        ? target
        : this.rotation + ((((target - this.rotation) % 360) + 360) % 360);
  }

  override render() {
    const imgStyle = { transform: `rotate(${this.rotation}deg)` };

    return html`
      <i class=${classMap({ "time-table-style": true })}>
        <img
          src=${timeTableImage}
          width="250"
          height="250"
          alt="time table"
          style=${styleMap(imgStyle)}
        />
      </i>
    `;
  }
}
