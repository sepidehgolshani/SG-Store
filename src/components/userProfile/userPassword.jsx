import React, { useState } from "react";
import {
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
} from "firebase/auth";
import { auth } from "../../authentication/firebase";

const UserPassword = ({ onClose }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user || !currentPassword || !newPassword) return;

    const credential = EmailAuthProvider.credential(
      user.email,
      currentPassword
    );

    try {
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      setSuccess("Password updated successfully.");
      setError("");
      setCurrentPassword("");
      setNewPassword("");
      if (onClose) onClose(); // optional: close the password section
    } catch (err) {
      setError(err.message || "An error occurred.");
      setSuccess("");
    }
  };

  return (
    <div className="mt-1">
      <label className="d-none">Current Password</label>
      <input
        type="password"
        className="form-control input-underline mb-1  small-placeholder"
        style={{ width: "200px" }}
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        placeholder="Current Password"
      />

      <label className="d-none">New Password</label>
      <input
        type="password"
        className="form-control input-underline mb-3  small-placeholder"
        style={{ width: "200px" }}
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        placeholder="New Password"
      />

      {error && (
        <div className="text-danger small-label">
          {"Wrong password. Please try again!"}
        </div>
      )}
      {success && <div className="text-success">{success}</div>}

      <button
        className="btn btn-outline-dark rounded-0 my-2 py-1"
        onClick={handleSave}
        style={{ width: "250px" }}
      >
        CHANGE PASSWORD
      </button>
    </div>
  );
};

export default UserPassword;
