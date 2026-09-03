import "./index.css";
import { TimeToolkit } from "./timeToolkit";

if (!customElements.get("time-toolkit")) {
  customElements.define("time-toolkit", TimeToolkit);
}
