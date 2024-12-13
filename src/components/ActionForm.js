import "./ActionForm.css";

const ActionForm = ({ onClose }) => {
  return (
    <div className="modal visible" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Action Form</h2>
        <form>
          <div className="form-group">
            <label>IC:</label>
            <input type="text" />
          </div>
          <div className="form-group">
            <label>Name:</label>
            <input type="text" />
          </div>
          <div className="form-group">
            <label>Dr Name:</label>
            <input type="text" />
          </div>
          <div className="form-group">
            <label>Diagnosis:</label>
            <input type="text" />
          </div>
          <div className="form-actions">
            <button type="button" className="approve-btn" onClick={onClose}>
              Approve
            </button>
            <button type="button" className="reject-btn" onClick={onClose}>
              Reject
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ActionForm;
