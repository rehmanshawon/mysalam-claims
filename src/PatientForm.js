// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./PatientForm.css";

// const PatientForm = () => {
//   const [formData, setFormData] = useState({
//     Patient_Name: "",
//     NRIC: "",
//     Date_of_admission: "",
//     Date_of_discharge: "",
//     Diagnosis: "",
//     Follow_up_notes: "",
//     Scanned_Form: null,
//     Image_Path: "",
//   });

//   const navigate = useNavigate();

//   const [uploadResponse, setUploadResponse] = useState(null);

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     setFormData({
//       ...formData,
//       [name]: files ? files[0] : value,
//     });

//     if (name === "Scanned_Form" && files && files[0]) {
//       handleFileUpload(files[0]);
//     }
//   };

//   const handleFileUpload = async (file) => {
//     const apiUrl =
//       "https://ge-ml-app.southeastasia.cloudapp.azure.com/upload_image";

//     const formData = new FormData();
//     formData.append("file", file);
//     console.log("formData", formData);

//     try {
//       const response = await fetch(apiUrl, {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         throw new Error("File upload failed");
//       }

//       const data = await response.json();
//       setUploadResponse(data);
//       console.log("data", data);

//       setFormData((prevData) => ({
//         ...prevData,
//         Image_Path: data.filename || "", // Update Image_Path if API provides it
//       }));
//     } catch (error) {
//       console.error("Error uploading file:", error);
//       setUploadResponse({ error: error.message });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const apiUrl =
//       "https://prod-31.southeastasia.logic.azure.com:443/workflows/e01e6f94eec1414289d0484bc9ef56e7/triggers/manual/paths/invoke?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=YnOmD1mzVwLhNahDDPAoxgNtPa_93Q0-HhUfwoW5L-w";

//     const formPayload = new FormData();
//     Object.entries(formData).forEach(([key, value]) => {
//       if (key === "Scanned_Form" && value instanceof File) {
//         formPayload.append(key, value);
//       } else {
//         formPayload.append(key, value);
//       }
//     });

//     try {
//       const response = await fetch(apiUrl, {
//         method: "POST",
//         body: formPayload,
//       });

//       if (!response.ok) {
//         throw new Error(
//           `Form submission failed with status ${response.status}`
//         );
//       }

//       const contentType = response.headers.get("Content-Type");
//       let data;
//       if (contentType && contentType.includes("application/json")) {
//         data = await response.json();
//       } else {
//         data = await response.text(); // Fallback for non-JSON responses
//       }

//       console.log("Submission Response:", data);
//       navigate("/");
//       // alert('Form submitted successfully!');
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       alert("Failed to submit form. Please try again.");
//     }
//   };

//   return (
//     <div className="container p-6 max-w-lg mx-auto bg-white rounded-2xl shadow-md">
//       <h2 className="text-xl font-bold mb-4 text-center text-blue-600">
//         Claim Form
//       </h2>
//       <form
//         onSubmit={handleSubmit}
//         className="space-y-4"
//         style={{ margin: "10px" }}
//       >
//         <div className="row">
//           <div className="col-25">
//             <label className="block text-sm font-medium mb-1 text-gray-700">
//               Patient Name
//             </label>
//           </div>
//           <div className="col-75">
//             <input
//               type="text"
//               name="Patient_Name"
//               value={formData.Patient_Name}
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               style={{ padding: "10px" }}
//             />
//           </div>
//         </div>
//         <div className="row">
//           <div className="col-25">
//             <label className="block text-sm font-medium mb-1 text-gray-700">
//               NRIC
//             </label>
//           </div>
//           <div className="col-75">
//             <input
//               type="text"
//               name="NRIC"
//               value={formData.NRIC}
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//             />
//           </div>
//         </div>
//         <div className="row">
//           <div className="col-25">
//             <label className="block text-sm font-medium mb-1 text-gray-700">
//               Date of Admission
//             </label>
//           </div>
//           <div className="col-75">
//             <input
//               type="date"
//               name="Date_of_admission"
//               value={formData.Date_of_admission}
//               onChange={handleChange}
//               className=""
//               style={{ padding: "5px" }}
//             />
//           </div>
//         </div>
//         <div className="row">
//           <div className="col-25">
//             <label className="block text-sm font-medium mb-1 text-gray-700">
//               Date of Discharge
//             </label>
//           </div>
//           <div className="col-75">
//             <input
//               type="date"
//               name="Date_of_discharge"
//               value={formData.Date_of_discharge}
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               style={{ padding: "5px" }}
//             />
//           </div>
//         </div>
//         <div className="row">
//           <div className="col-25">
//             <label>Diagnosis</label>
//           </div>
//           <div className="col-75">
//             <textarea
//               name="Diagnosis"
//               value={formData.Diagnosis}
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               rows="3"
//               style={{ padding: "10px" }}
//             ></textarea>
//           </div>
//         </div>
//         <div className="row">
//           <div className="col-25">
//             <label
//               style={{ padding: 10 }}
//               className="block text-sm font-medium mb-1 text-gray-700"
//             >
//               Follow-up Notes
//             </label>
//           </div>
//           <div className="col-75">
//             <textarea
//               name="Follow_up_notes"
//               value={formData.Follow_up_notes}
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               rows="3"
//               style={{ padding: "10px" }}
//             ></textarea>
//           </div>
//         </div>
//         <div className="row">
//           <div className="col-25">
//             <label className="block text-sm font-medium mb-1 text-gray-700">
//               Scanned Form
//             </label>
//           </div>
//           <div className="col-75">
//             <input
//               type="file"
//               name="Scanned_Form"
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               style={{ padding: "10px" }}
//             />

//             {uploadResponse && (
//               <div className="text-sm text-gray-600 mt-2">
//                 {uploadResponse.error
//                   ? `Upload Error: ${uploadResponse.error}`
//                   : `Upload Success: ${
//                       uploadResponse.filePath || "File uploaded successfully"
//                     }`}
//               </div>
//             )}
//           </div>
//         </div>
//         <div className="row">
//           <div className="col-25">
//             <label className="block text-sm font-medium mb-1 text-gray-700">
//               Image Path
//             </label>
//           </div>
//           <div className="col-75">
//             <input
//               type="text"
//               name="Image_Path"
//               value={formData.Image_Path}
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               style={{ padding: "10px" }}
//             />
//           </div>
//         </div>
//         <button type="submit" className="submit-button">
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// };

// export default PatientForm;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PatientForm.css";

const PatientForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Patient_Name: "",
    NRIC: "",
    Date_of_admission: "",
    Date_of_discharge: "",
    Diagnosis: "",
    Follow_up_notes: "",
    Scanned_Form: null,
    Image_Path: "",
  });

  const [uploadResponse, setUploadResponse] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    // Handle file input separately
    if (files && files[0]) {
      setFormData((prevData) => ({
        ...prevData,
        [name]: files[0],
      }));
      if (name === "Scanned_Form") {
        handleFileUpload(files[0]);
      }
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleFileUpload = async (file) => {
    const apiUrl =
      "https://ge-ml-app.southeastasia.cloudapp.azure.com/upload_image";
    const uploadFormData = new FormData();
    uploadFormData.append("file", file);

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        body: uploadFormData,
      });

      if (!response.ok) {
        throw new Error("File upload failed");
      }

      const data = await response.json();
      setUploadResponse(data);

      // Update the image path if available
      setFormData((prevData) => ({
        ...prevData,
        Image_Path: data.filename || "",
      }));
    } catch (error) {
      console.error("Error uploading file:", error);
      setUploadResponse({ error: error.message });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const apiUrl =
      "https://prod-31.southeastasia.logic.azure.com:443/workflows/e01e6f94eec1414289d0484bc9ef56e7/triggers/manual/paths/invoke?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=YnOmD1mzVwLhNahDDPAoxgNtPa_93Q0-HhUfwoW5L-w";

    const formPayload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      formPayload.append(key, value);
    });

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        body: formPayload,
      });

      if (!response.ok) {
        throw new Error(
          `Form submission failed with status ${response.status}`
        );
      }

      // Handle JSON or text response
      const contentType = response.headers.get("Content-Type");
      const data =
        contentType && contentType.includes("application/json")
          ? await response.json()
          : await response.text();

      console.log("Submission Response:", data);
      navigate("/");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit form. Please try again.");
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="patient-form-wrapper">
      <div className="patient-form-container">
        <h2 className="form-title">Claim Form</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="Patient_Name">Patient Name</label>
            <input
              type="text"
              id="Patient_Name"
              name="Patient_Name"
              value={formData.Patient_Name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="NRIC">NRIC</label>
            <input
              type="text"
              id="NRIC"
              name="NRIC"
              value={formData.NRIC}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="Date_of_admission">Date of Admission</label>
            <input
              type="date"
              id="Date_of_admission"
              name="Date_of_admission"
              value={formData.Date_of_admission}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="Date_of_discharge">Date of Discharge</label>
            <input
              type="date"
              id="Date_of_discharge"
              name="Date_of_discharge"
              value={formData.Date_of_discharge}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="Diagnosis">Diagnosis</label>
            <textarea
              id="Diagnosis"
              name="Diagnosis"
              rows="3"
              value={formData.Diagnosis}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="Follow_up_notes">Follow-up Notes</label>
            <textarea
              id="Follow_up_notes"
              name="Follow_up_notes"
              rows="3"
              value={formData.Follow_up_notes}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="Scanned_Form">Discharge Note</label>
            <input
              type="file"
              id="Scanned_Form"
              name="Scanned_Form"
              onChange={handleChange}
            />
            {uploadResponse && (
              <div className="form-response">
                {uploadResponse.error
                  ? `Upload Error: ${uploadResponse.error}`
                  : `Upload Success: ${
                      uploadResponse.filePath || "File uploaded successfully"
                    }`}
              </div>
            )}
          </div>

          <div className="form-group">
            {/* <label htmlFor="Image_Path">Image Path</label> */}
            <input
              type="text"
              id="Image_Path"
              name="Image_Path"
              value={formData.Image_Path}
              onChange={handleChange}
              hidden={true}
            />
          </div>

          <div className="form-buttons">
            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button type="submit" className="submit-button">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientForm;
