import board from "../../../../../workspace/canvas/frames.mock-dashboard.json";
import { departments, periods } from "./data";

// One fixture catalog for the board, stories and standalone case links.
export function dashboardCase(id: string) {
  const frame = board.frames.find(frame => frame.id === id) ?? board.frames.find(frame => frame.id === "dashboard-ready")!;
  const props: { initialState?: string; initialPeriod?: string; initialDepartment?: string } = frame.props;
  return {
    initialState: props.initialState === "loading" ? "loading" : "ready",
    initialPeriod: periods.find(period => period === props.initialPeriod) ?? "today",
    initialDepartment: departments.find(department => department === props.initialDepartment) ?? "all",
  } as const;
}
