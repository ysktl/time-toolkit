import { LitElement } from "lit";
export declare class TimeTable extends LitElement {
    static styles: import("lit").CSSResult;
    currentHour: number;
    private rotateMode;
    updated(changedProperties: Map<string, unknown>): void;
    render(): import("lit").TemplateResult<1>;
}
