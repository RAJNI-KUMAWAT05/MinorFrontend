import React, { useState } from "react";
import axios from "axios";

const AddPatient = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    bed: "",
    ward: "",
    heartRate: "",
    bloodPressure: "",
    spo2: "",
    temperature: "",
    medicalHistory: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Update input state
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleAddPatient = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setErrorMsg("You are not logged in. Token missing.");
        setLoading(false);
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/patients",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setSuccessMsg("Patient added successfully!");

      // Clear form after success
      setFormData({
        name: "",
        age: "",
        gender: "",
        phone: "",
        address: "",
        bed: "",
        ward: "",
        heartRate: "",
        bloodPressure: "",
        spo2: "",
        temperature: "",
        medicalHistory: "",
      });
    } catch (error) {
      console.error("SERVER ERROR:", error.response?.data || error);
      setErrorMsg(
        error.response?.data?.message ||
          "Failed to add patient. Check all fields."
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
      <div className="bg-white w-full max-w-4xl shadow-xl rounded-2xl p-8 border border-gray-200">

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">
          ➕ Add New Patient
        </h2>

        {/* Success/Failure Alerts */}
        {successMsg && (
          <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
            {successMsg}
          </p>
        )}
        {errorMsg && (
          <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
            {errorMsg}
          </p>
        )}

        {/* FORM */}
        <form onSubmit={handleAddPatient} className="space-y-8">

          {/* PERSONAL INFO */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input-field"
              />

              <input
                name="age"
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                required
                className="input-field"
              />

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="input-field"
              >
                <option value="">Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <input
                name="phone"
                type="text"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="input-field"
              />

              <input
                name="address"
                type="text"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>

            {/* BED + WARD */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <input
                name="bed"
                type="text"
                placeholder="Bed Number"
                value={formData.bed}
                onChange={handleChange}
                required
                className="input-field"
              />
<select
  name="ward"
  value={formData.ward}
  onChange={handleChange}
  required
  className="input-field"
>
  <option value="">Select Ward</option>
  <option value="ICU">ICU</option>
  <option value="Emergency">Emergency</option>
  <option value="General Ward">General Ward</option>
  <option value="CCU">CCU</option>
  <option value="NICU">NICU</option>
  <option value="Private Room">Private Room</option>
</select>

              
            </div>
          </div>

          {/* VITAL SIGNS */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Initial Vital Signs
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                name="heartRate"
                type="number"
                placeholder="Heart Rate (BPM)"
                value={formData.heartRate}
                onChange={handleChange}
                required
                className="input-field"
              />

              <input
                name="bloodPressure"
                type="text"
                placeholder="Blood Pressure (120/80)"
                value={formData.bloodPressure}
                onChange={handleChange}
                required
                className="input-field"
              />

              <input
                name="spo2"
                type="number"
                placeholder="SpO₂ (%)"
                value={formData.spo2}
                onChange={handleChange}
                required
                className="input-field"
              />

              <input
                name="temperature"
                type="number"
                placeholder="Temperature (°C)"
                value={formData.temperature}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>
          </div>

          {/* MEDICAL HISTORY */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Medical History
            </h3>

            <textarea
              name="medicalHistory"
              placeholder="Any known medical history, allergies, etc..."
              value={formData.medicalHistory}
              onChange={handleChange}
              rows="4"
              className="input-field"
            ></textarea>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-lg transition"
          >
            {loading ? "Adding Patient..." : "Add Patient"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddPatient;
