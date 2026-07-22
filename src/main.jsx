import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store/store";
import App from "./App";
import "./styles/variables.css";
import "./styles/app.css";

// Note: StrictMode is intentionally not used here. In dev it double-invokes
// effects, which briefly creates two Lenis smooth-scroll instances driving
// the window at once — that's what caused scrolling to feel like it was
// running away / "falling".
ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);
