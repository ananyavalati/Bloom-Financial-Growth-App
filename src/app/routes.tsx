import { createBrowserRouter } from "react-router";
import LandingPage from "./pages/LandingPage";
import QuizPage from "./pages/QuizPage";
import GardenPage from "./pages/GardenPage";
import ToolboxPage from "./pages/ToolboxPage";
import ToolPage from "./pages/ToolPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/quiz",
    Component: QuizPage,
  },
  {
    path: "/garden",
    Component: GardenPage,
  },
  {
    path: "/toolbox",
    Component: ToolboxPage,
  },
  {
    path: "/tool/:toolId",
    Component: ToolPage,
  },
]);
