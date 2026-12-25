import { createBrowserRouter, RouterProvider, Outlet, ScrollRestoration, Navigate } from "react-router";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";

// Shared background/typography for every route, plus scroll handling:
// ScrollRestoration opens new pages at the top, restores scroll position on
// back/forward, and scrolls to a #hash target (e.g. /#projects) when one is
// present — all from the data router APIs, no extra code needed.
const Layout = () => (
  <div className="bg-graph-paper text-text font-body min-h-screen overflow-x-clip">
    <Outlet />
    <ScrollRestoration />
  </div>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/projects/:slug", element: <ProjectPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
