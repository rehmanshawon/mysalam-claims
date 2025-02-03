import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Claims from "./Claims";
// import ClaimDetails from "./ClaimDetails";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClaimsTable from "./components/ClaimsTable";
import PatientForm from "./components/PatientForm";
import "./App.css"; // For global styles

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          {/* <ClaimsTable /> */}
          <Routes>
            <Route path="/" element={<ClaimsTable />} />
            <Route path="/patient-info" element={<PatientForm />} />
            {/* <Route path="/claims" element={<Claims />} />
            <Route path="/claims/details" element={<ClaimDetails />} /> */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
