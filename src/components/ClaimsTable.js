import React, { useState } from "react";
import Modal from "./Modal";
import ActionForm from "./ActionForm";

const ClaimsTable = () => {
  const [modalImage, setModalImage] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const openModal = (imageSrc) => {
    setModalImage(imageSrc);
  };

  const closeModal = () => {
    setModalImage(null);
  };

  const openForm = () => {
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
  };

  const claims = [
    {
      id: "CL001",
      holder: "Jaspreet kaur",
      date: "2024-12-01",
      status: "Pending",
      amount: "$10,000",
      image: "/Sample1.png",
    },
    {
      id: "CL002",
      holder: "Jane Smith",
      date: "2024-12-02",
      status: "Pending",
      amount: "$5,000",
      image: "/image1.png",
    },
    {
      id: "CL003",
      holder: "Michael Brown",
      date: "2024-12-03",
      status: "Denied",
      amount: "$0",
      image: "/image1.png",
    },
  ];

  return (
    <div>
      <h1>Claims</h1>
      <table id="claims-table">
        <thead>
          <tr>
            <th>Claim ID</th>
            <th>Policy Holder</th>
            <th>Date of Claim</th>
            <th>Status</th>
            <th>Amount</th>
            <th>View</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {claims.map((claim) => (
            <tr key={claim.id}>
              <td>{claim.id}</td>
              <td>{claim.holder}</td>
              <td>{claim.date}</td>
              <td>{claim.status}</td>
              <td>{claim.amount.replace("$", "RM")}</td>
              <td className="view-clam-btn">
                <a href={claim.image} target="_blank" rel="noopener noreferrer">
                  <button className="view-btn"> View Claim</button>
                </a>
                <a onClick={() => openModal(claim.image)} rel="noopener noreferrer">
                  <button className="view-btn">View Info</button>
                </a>
                {/* <button
                  className="view-btn"
                  onClick={() => openModal(claim.image)}
                >
                  View
                </button> */}
              </td>
              <td>
                <button className="action-btn" onClick={openForm}>
                  Action
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {modalImage && <Modal imageSrc={modalImage} onClose={closeModal} />}
      {showForm && <ActionForm onClose={closeForm} />}
    </div>
  );
};

export default ClaimsTable;
