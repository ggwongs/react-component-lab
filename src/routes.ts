import { createBrowserRouter } from "react-router";
import CatalogLayout from "./layouts/CatalogLayout";
import Home from "./pages/Home";
import ComponentPage from "./pages/ComponentPage";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    Component: CatalogLayout,
    children: [
      { index: true, Component: Home },
      { path: "components/:id", Component: ComponentPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
