import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Donor from "./pages/register-donor";
import Hospital from "./pages/register-hospital";
import BloodBank from "./pages/register-bloodbank";
import Login from "./pages/login";
import Emergency from "./pages/emergency";
import BecomeDonor from "./pages/become_donor";
import FindDonor from "./pages/finddonor";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div style={{ marginTop: "50px" }}>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/donor" element={<Donor />} />
          <Route path="/hospital" element={<Hospital />} />
          <Route path="/bloodbank" element={<BloodBank />} />
          <Route path="/login" element={<Login />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/finddonor" element={<FindDonor />} />
          <Route path="/become_donor" element={<BecomeDonor/>}/>
          <Route path="/ProtectedRoute" element={<ProtectedRoute/>}/>

        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;