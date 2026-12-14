import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

@customElement("hour-display")
export class HourDisplay extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    .hour-display {
      color: #99d5ea;
      background-color: #00284a;
      text-align: center;
    }
    .hour-label {
      position: absolute;
      left: 140px;
      top: 10px;
      font-size: 1.5rem;
    }
    .hour-about {
      position: absolute;
      left: 190px;
      top: 0px;
      font-size: 3rem;
    }
  `;

  @property({ type: Number }) currentHour = 0;

  override render() {
    const meridiem = this.currentHour < 12 ? "AM" : "PM";
    const formattedHour = String(this.currentHour % 12).padStart(2, "0");

    return html`
      <div class=${classMap({ "hour-display": true })}>
        <span class=${classMap({ "hour-label": true })}>${meridiem}</span>
        <span class=${classMap({ "hour-about": true })}>${formattedHour}</span>
      </div>
    `;
  }
}
