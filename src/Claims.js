// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Claims = () => {
//   const navigate = useNavigate();

//   const claims = [
//     {
//       ic: "IC99901",
//       patient: "John Doe (Age: 45)",
//       doctor: "Dr. Wilson",
//       hospital: "Hospital Pantai",
//       dateOfAdmission: "2024-12-11",
//       similarityScore: "Fetching...",
//     },
//     // Add more claims here as needed
//   ];

//   const handleDetailClick = (claim) => {
//     navigate("/claims/details", { state: claim });
//   };

//   return (
//     <div>
//       <header>
//         <h1>Claims</h1>
//       </header>
//       <main>
//         <table>
//           <thead>
//             <tr>
//               <th>IC</th>
//               <th>Patient</th>
//               <th>Doctor</th>
//               <th>Hospital</th>
//               <th>Date of Admission</th>
//               <th>Similarity Score</th>
//               <th>Detail</th>
//             </tr>
//           </thead>
//           <tbody>
//             {claims.map((claim, index) => (
//               <tr key={index}>
//                 <td>{claim.ic}</td>
//                 <td>{claim.patient}</td>
//                 <td>{claim.doctor}</td>
//                 <td>{claim.hospital}</td>
//                 <td>{claim.dateOfAdmission}</td>
//                 <td>{claim.similarityScore}</td>
//                 <td>
//                   <button onClick={() => handleDetailClick(claim)}>
//                     Detail
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </main>
//       <footer>
//         <p>© 2024 Great Eastern Ltd.</p>
//       </footer>
//     </div>
//   );
// };

// export default Claims;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Claims = () => {
  const [claims, setClaims] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("/get_results")
      .then((response) => {
        console.log("res", response);
        const formattedClaims = response.data.map((item, index) => ({
          id: index,
          ic: item.New_Claim.IC,
          patient: `${item.New_Claim.Patient_Name} (Age: ${item.New_Claim.Age})`,
          doctor: item.New_Claim.Doctor,
          hospital: item.New_Claim.Hospital,
          dateOfAdmission: item.New_Claim.Date_Admission,
          similarityScore:
            item.Analysis_Result.length > 0
              ? `${(item.Analysis_Result[0].Similarity_Score * 100).toFixed(
                  2
                )}%`
              : "N/A",
          details: item,
        }));
        setClaims(formattedClaims);
      })
      .catch((error) => console.error("Error fetching claims:", error));
  }, []);

  const handleDetailClick = (claimDetails) => {
    navigate("/claims/details", { state: claimDetails });
  };

  return (
    <div>
      <header>
        <h1>Claims</h1>
      </header>
      <main>
        <table>
          <thead>
            <tr>
              <th>IC</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Hospital</th>
              <th>Date of Admission</th>
              <th>Similarity Score</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((claim) => (
              <tr key={claim.id}>
                <td>{claim.ic}</td>
                <td>{claim.patient}</td>
                <td>{claim.doctor}</td>
                <td>{claim.hospital}</td>
                <td>{claim.dateOfAdmission}</td>
                <td>{claim.similarityScore}</td>
                <td>
                  <button onClick={() => handleDetailClick(claim.details)}>
                    Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
      <footer>
        <p>© 2024 Great Eastern Ltd.</p>
      </footer>
    </div>
  );
};

export default Claims;
