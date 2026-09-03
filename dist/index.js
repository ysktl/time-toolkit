import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import timetable_250_namespaceObject from "./static/svg/timetable_250.svg";
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : null === desc ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if ("object" == typeof Reflect && "function" == typeof Reflect.metadata) return Reflect.metadata(metadataKey, metadataValue);
}
const RotateMode = {
    DAY: 0,
    NOON: 1,
    EVENING: 2,
    NIGHT: 3
};
const rotationRules = [
    {
        startHour: 0,
        rotateMode: RotateMode.NIGHT
    },
    {
        startHour: 7,
        rotateMode: RotateMode.DAY
    },
    {
        startHour: 10,
        rotateMode: RotateMode.NOON
    },
    {
        startHour: 16,
        rotateMode: RotateMode.EVENING
    },
    {
        startHour: 19,
        rotateMode: RotateMode.NIGHT
    }
];
class TimeTable extends LitElement {
    static{
        this.styles = css`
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
    }
    updated(changedProperties) {
        if (changedProperties.has("currentHour")) {
            const initial = rotationRules.slice().reverse().find((rule)=>rule.startHour <= this.currentHour);
            this.rotateMode = initial?.rotateMode ?? RotateMode.DAY;
        }
    }
    render() {
        const imgStyle = {
            transform: `rotate(${90 * this.rotateMode}deg)`
        };
        return html`
      <i class=${classMap({
            "time-table-style": true
        })}>
        <img
          src=${timetable_250_namespaceObject}
          width="250"
          height="250"
          alt="time table"
          style=${styleMap(imgStyle)}
        />
      </i>
    `;
    }
    constructor(...args){
        super(...args), this.currentHour = 0, this.rotateMode = RotateMode.DAY;
    }
}
_ts_decorate([
    property({
        type: Number
    })
], TimeTable.prototype, "currentHour", void 0);
_ts_decorate([
    state(),
    _ts_metadata("design:type", void 0 === RotateMode ? Object : RotateMode)
], TimeTable.prototype, "rotateMode", void 0);
TimeTable = _ts_decorate([
    customElement("time-table")
], TimeTable);
function hourDisplay_ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : null === desc ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
class HourDisplay extends LitElement {
    static{
        this.styles = css`
    :host {
      display: block;
    }
    .hour-display {
      color: #99d5ea;
      backgroundcolor: #00284a;
      textalign: center;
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
    }
    render() {
        const dividHour = this.currentHour % 12;
        const formattedHour = String(dividHour).padStart(2, "0");
        return html`
      <div class=${classMap({
            "hour-display": true
        })}>
        <span class=${classMap({
            "hour-label": true
        })}>AM</span>
        <span class=${classMap({
            "hour-about": true
        })}>${formattedHour}</span>
      </div>
    `;
    }
    constructor(...args){
        super(...args), this.currentHour = 0;
    }
}
hourDisplay_ts_decorate([
    property({
        type: Number
    })
], HourDisplay.prototype, "currentHour", void 0);
HourDisplay = hourDisplay_ts_decorate([
    customElement("hour-display")
], HourDisplay);
function dateDisplay_ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : null === desc ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
class DateDisplay extends LitElement {
    static{
        this.styles = css`
    :host {
      display: block;
    }
    .date-display {
      color: #99d5ea;
      backgroundcolor: #00284a;
      textalign: center;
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
    }
    render() {
        const yyyy = this.currentDate.getFullYear();
        const mm = String(this.currentDate.getMonth() + 1).padStart(2, "0");
        const dd = String(this.currentDate.getDate()).padStart(2, "0");
        const formattedDate = `${yyyy}-${mm}-${dd}`;
        return html`
      <div class=${classMap({
            "date-display": true
        })}>
        <span class=${classMap({
            "date-label": true
        })}>DATE</span>
        <br />
        <span class=${classMap({
            "date-about": true
        })}>${formattedDate}</span>
      </div>
    `;
    }
    constructor(...args){
        super(...args), this.currentDate = new Date();
    }
}
dateDisplay_ts_decorate([
    property({
        type: Object
    })
], DateDisplay.prototype, "currentDate", void 0);
DateDisplay = dateDisplay_ts_decorate([
    customElement("date-display")
], DateDisplay);
function timeToolkit_ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : null === desc ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
class TimeToolkit extends LitElement {
    static{
        this.styles = css`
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
    }
    render() {
        const currentDate = new Date();
        const currentHour = currentDate.getHours();
        return html`
      <div class=${classMap({
            "time-toolkit": true
        })}>
        <time-table .currentHour=${currentHour}></time-table>
        <section class=${classMap({
            "time-toolkit-section": true
        })}>
          <hour-display .currentHour=${currentHour}></hour-display>
          <date-display .currentDate=${currentDate}></date-display>
        </section>
      </div>
    `;
    }
}
TimeToolkit = timeToolkit_ts_decorate([
    customElement("time-toolkit")
], TimeToolkit);
if (!customElements.get("time-toolkit")) customElements.define("time-toolkit", TimeToolkit);
