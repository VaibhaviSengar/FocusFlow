import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/layout/layout";

import Dashboard from "./pages/Dashboard";
import Timer from "./pages/Timer";
import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Goals from "./pages/Goals";
import Notes from "./pages/Notes";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<Dashboard />} />

          <Route path="timer" element={<Timer />} />

          <Route path="tasks" element={<Tasks />} />

          <Route path="analytics" element={<Analytics />} />

          <Route path="goals" element={<Goals />} />

          <Route path="notes" element={<Notes />} />

          <Route path="settings" element={<Settings />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;