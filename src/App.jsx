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
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Customer Flow */}
        <Route path="/customer-login" element={<CustomerLogin />} />
        <Route path="/sports" element={<SelectSports />} />
        <Route path="/turfs" element={<NearbyTurfs />} />
        <Route path="/availability" element={<Availability />} />
        <Route path="/group-split" element={<GroupSplit />} />
        <Route path="/payment" element={<Payment />} />

        {/* Turf Owner Flow */}
        <Route path="/turf-login" element={<TurfLogin />} />
        <Route path="/turf-dashboard" element={<TurfDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
