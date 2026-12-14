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
      color: #99d5ea;
      background-color: #00284a;
      text-align: center;
      display: flex;
      border-top: 1px solid #7daabaa0;
    }
    .date-label {
      position: absolute;
      left: 160px;
      top: 65px;
      font-size: 1.25rem;
    }
    .date-about {
      position: absolute;
      left: 140px;
      top: 90px;
      font-size: 1.2rem;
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
        <br />
        <span class=${classMap({ "date-about": true })}>${formattedDate}</span>
      </div>
    `;
  }
}
