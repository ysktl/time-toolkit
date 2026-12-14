import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import "./components/timeTable";
import "./components/hourDisplay";
import "./components/dateDisplay";

@customElement("time-toolkit")
export class TimeToolkit extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    .time-toolkit {
      display: flex;
      flex-direction: column;
      position: absolute;
      z-index: 5;
      width: 250px;
      height: 120px;
    }
    .time-toolkit-section {
      display: grid;
      grid-template-rows: 50% 50%;
      grid-template-columns: 1fr;
      align-content: space-around;
      background-color: #00284a;
      color: #99d5ea;
      width: 100%;
      height: 100%;
      border: 2px solid #00284e;
    }
  `;

  /** Fixed time to display. When unset, the element shows the live clock. */
  @property({ attribute: false }) date?: Date;

  @state() private now = new Date();
  private timerId?: ReturnType<typeof setInterval>;

  override connectedCallback() {
    super.connectedCallback();
    this.now = new Date();
    this.timerId = setInterval(() => {
      this.now = new Date();
    }, 60_000);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.timerId);
  }

  override render() {
    const currentDate = this.date ?? this.now;
    const currentHour = currentDate.getHours();

    return html`
      <div class=${classMap({ "time-toolkit": true })}>
        <time-table .currentHour=${currentHour}></time-table>
        <section class=${classMap({ "time-toolkit-section": true })}>
          <hour-display .currentHour=${currentHour}></hour-display>
          <date-display .currentDate=${currentDate}></date-display>
        </section>
      </div>
    `;
  }
}
