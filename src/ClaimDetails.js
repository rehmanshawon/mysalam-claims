// import React from "react";
// import { useLocation } from "react-router-dom";
// import "./ClaimDetails.css";

// const ClaimDetails = () => {
//   const location = useLocation();
//   const claim = location.state;

//   return (
//     <div className="claim-details-container">
//       {/* Claim Information Card */}
//       <div className="card">
//         <h2>Claim Information</h2>
//         <p>
//           <strong>IC:</strong> {claim.ic}
//         </p>
//         <p>
//           <strong>Patient:</strong> {claim.patient}
//         </p>
//         <p>
//           <strong>Doctor:</strong> {claim.doctor}
//         </p>
//         <p>
//           <strong>Hospital:</strong> {claim.hospital}
//         </p>
//         <p>
//           <strong>Date of Admission:</strong> {claim.dateOfAdmission}
//         </p>
//         <p>
//           <strong>Diagnosis:</strong> Classical Hodgkin's Lymphoma, nodular
//           sclerosing type
//         </p>
//         <p>
//           <strong>Follow-up Notes:</strong> The patient will receive combination
//           radiation and chemotherapy. The overall 5-year survival rate for
//           Hodgkin's disease with treatment is 82%. PET scans are a useful means
//           of staging and follow-up to determine relapse.
//         </p>
//       </div>

//       {/* Analysis Result Card */}
//       <div className="card">
//         <h2>Analysis Result</h2>
//         <p>
//           <strong>🚨 Potential Fraud Detected!</strong>
//         </p>
//         <p>
//           <strong>Matched Record IC:</strong> IC21680
//         </p>
//         <p>
//           <strong>Similarity Score:</strong> 95.92%
//         </p>
//         <p>
//           <strong>Suspicious Patterns Detected:</strong>
//         </p>
//         <ul>
//           <li>Different doctor, similar details</li>
//           <li>Very similar follow-up notes</li>
//         </ul>
//       </div>

//       {/* Matching Record Details Card */}
//       <div className="card">
//         <h2>Matching Record Details</h2>
//         <p>
//           <strong>Patient:</strong> Thomas Price (Age: 69)
//         </p>
//         <p>
//           <strong>Hospital:</strong> Hospital Universiti Sains Malaysia
//         </p>
//         <p>
//           <strong>Doctor:</strong> Dr. Lyons
//         </p>
//         <p>
//           <strong>Diagnosis:</strong> Classical Hodgkin's Lymphoma, nodular
//           sclerosing type
//         </p>
//         <p>
//           <strong>Date of Admission:</strong> 2024-12-10
//         </p>
//         <p>
//           <strong>Follow-up Notes:</strong> The patient will receive combination
//           radiation and chemotherapy. The overall 5-year survival rate for
//           Hodgkin's disease with treatment is 82%. PET scans are a useful means
//           of staging and follow-up to determine relapse. This patient has
//           received a PET scan, which will be entered and updated soon.
//         </p>
//       </div>

//       {/* Footer */}
//       <footer>
//         <p>© 2024 Great Eastern Ltd.</p>
//       </footer>
//     </div>
//   );
// };

// export default ClaimDetails;

import React from "react";
import { useLocation } from "react-router-dom";
import "./ClaimDetails.css";

const ClaimDetails = () => {
  const location = useLocation();
  const claim = location.state;

  const { New_Claim, Analysis_Result } = claim;

  return (
    <div className="claim-details-container">
      {/* Claim Information Card */}
      <div className="card">
        <h2>Claim Information</h2>
        {Object.entries(New_Claim).map(([key, value]) => (
          <p key={key}>
            <strong>{key.replace(/_/g, " ")}:</strong> {value || "N/A"}
          </p>
        ))}
      </div>

      {/* Analysis Result Card */}
      {Analysis_Result.length > 0 && (
        <div className="card">
          <h2>Analysis Result</h2>
          <p>
            <strong>🚨 Potential Fraud Detected!</strong>
          </p>
          <p>
            <strong>Matched Record IC:</strong> {Analysis_Result[0].Matched_IC}
          </p>
          <p>
            <strong>Similarity Score:</strong>{" "}
            {(Analysis_Result[0].Similarity_Score * 100).toFixed(2)}%
          </p>
          <p>
            <strong>Suspicious Patterns Detected:</strong>
          </p>
          <ul>
            {Analysis_Result[0].Fraud_Types.map((fraud, index) => (
              <li key={index}>{fraud}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Matching Record Details Card */}
      {Analysis_Result.length > 0 && (
        <div className="card">
          <h2>Matching Record Details</h2>
          {Object.entries(Analysis_Result[0].Matching_Record).map(
            ([key, value]) => (
              <p key={key}>
                <strong>{key.replace(/_/g, " ")}:</strong> {value || "N/A"}
              </p>
            )
          )}
        </div>
      )}

      {/* Footer */}
      <footer>
        <p>© 2024 Great Eastern Ltd.</p>
      </footer>
    </div>
  );
};

export default ClaimDetails;
