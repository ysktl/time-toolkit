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
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: #99d5ea;
      line-height: 1;
      white-space: nowrap;
    }
    .hour-text {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .hour-label {
      font-size: 24px;
    }
    .hour-about {
      font-size: 48px;
    }
  `;

  @property({ type: Number }) currentHour = 0;

  override render() {
    const meridiem = this.currentHour < 12 ? "AM" : "PM";
    const formattedHour = String(this.currentHour % 12).padStart(2, "0");

    return html`
      <div class=${classMap({ "hour-display": true })}>
        <span class=${classMap({ "hour-text": true })}>
          <span class=${classMap({ "hour-label": true })}>${meridiem}</span>
          <span class=${classMap({ "hour-about": true })}>${formattedHour}</span>
        </span>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hour-display": HourDisplay;
  }
}
