import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./standalone.css";
import { PrototypeShell } from "../../../../../workspace/presentation/PrototypeShell";
import { Dashboard } from "./Dashboard";
import { dashboardCase } from "./cases";
const fixture = dashboardCase(new URLSearchParams(location.search).get("case") ?? "dashboard-ready");
createRoot(document.getElementById("root")!).render(<StrictMode><PrototypeShell currentId="mock-dashboard-overview"><Dashboard {...fixture} /></PrototypeShell></StrictMode>);
