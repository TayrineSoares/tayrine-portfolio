import { useLayoutEffect } from "react";
import { createBrowserRouter, RouterProvider, Outlet, ScrollRestoration, Navigate } from "react-router";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";

// Shared background/typography for every route, plus scroll handling:
// ScrollRestoration opens new pages at the top, restores scroll position on
// back/forward, and scrolls to a #hash target (e.g. /#projects) when one is
// present — all from the data router APIs, no extra code needed.
//
// This still runs once more, directly, on the very first load of a fresh
// session: some mobile browsers restore a leftover scroll position (from a
// previous visit, or their own history cache) before React has even
// mounted, which ScrollRestoration can't undo since it only reacts to
// *navigations*, not the initial document load. Skipped when the URL
// already has a #hash to scroll to, so a direct link to a section still
// works.
const Layout = () => {
  useLayoutEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-graph-paper text-text font-body min-h-screen overflow-x-clip">
      <Outlet />
      <ScrollRestoration />
    </div>
  );
};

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
