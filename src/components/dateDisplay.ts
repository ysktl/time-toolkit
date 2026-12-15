import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

@customElement("date-display")
export class DateDisplay extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    .date-display {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      box-sizing: border-box;
      height: 100%;
      color: #99d5ea;
      line-height: 1;
      white-space: nowrap;
      border-top: 1px solid #7daabaa0;
    }
    .date-label {
      font-size: 20px;
    }
    .date-about {
      font-size: 19px;
    }
  `;

  @property({ type: Object }) currentDate = new Date();

  override render() {
    const yyyy = this.currentDate.getFullYear();
    const mm = String(this.currentDate.getMonth() + 1).padStart(2, "0");
    const dd = String(this.currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${yyyy}-${mm}-${dd}`;

    return html`
      <div class=${classMap({ "date-display": true })}>
        <span class=${classMap({ "date-label": true })}>DATE</span>
        <span class=${classMap({ "date-about": true })}>${formattedDate}</span>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "date-display": DateDisplay;
  }
}
