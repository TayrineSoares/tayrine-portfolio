import Home from "./pages/Home";

// Phase 3 adds a router here so project pages get their own URL; for now
// this wrapper just carries the shared page background/typography.
const App = () => (
  <div className="bg-graph-paper text-text font-body min-h-screen">
    <Home />
  </div>
);

export default App;
