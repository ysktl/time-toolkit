import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js";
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

const rotationRules: TimeTableRotation[] = [
  { startHour: 0, rotateMode: RotateMode.NIGHT },
  { startHour: 7, rotateMode: RotateMode.DAY },
  { startHour: 10, rotateMode: RotateMode.NOON },
  { startHour: 16, rotateMode: RotateMode.EVENING },
  { startHour: 19, rotateMode: RotateMode.NIGHT },
];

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
      transition: transform 0.3s ease;
    }
  `;

  @property({ type: Number }) currentHour = 0;
  @state() private rotateMode: RotateMode = RotateMode.DAY;

  override updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has("currentHour")) {
      const initial = rotationRules
        .slice()
        .reverse()
        .find((rule) => rule.startHour <= this.currentHour);
      this.rotateMode = initial?.rotateMode ?? RotateMode.DAY;
    }
  }

  override render() {
    const imgStyle = {
      transform: `rotate(${this.rotateMode * 90}deg)`,
    };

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
