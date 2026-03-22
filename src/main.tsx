import "./index.css";
import { App } from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import ScrolltoTop from "./common/components/ScrolltoTop.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ScrolltoTop />
    <App />
  </BrowserRouter>
);
