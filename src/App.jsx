import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CustomerLogin from "./pages/CustomerLogin";
import SelectSports from "./pages/SelectSports";
import NearbyTurfs from "./pages/NearbyTurfs";
import Availability from "./pages/Availability";
import GroupSplit from "./pages/GroupSplit";
import Payment from "./pages/Payment";
import TurfLogin from "./pages/TurfLogin";
import TurfDashboard from "./pages/TurfDashboard";

export default function App() {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      fontFamily: "Arial"
    }}>
      <h1>🚧 Website Under Construction 🚧</h1>
      <p>We are working on something awesome. Please check back soon.</p>
    </div>
  );
}
