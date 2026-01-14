import { render } from "preact";
import App from "./App";
import { loadConfig } from "./lib/config-mgr";

loadConfig().then(() => {
  render(<App />, document.getElementById("root")!);
});
