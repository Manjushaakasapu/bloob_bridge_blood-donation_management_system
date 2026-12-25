
import React, { useState } from "react";
import axios from "axios";

function Emergency() {

    const [request, setRequest] = useState(null);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        patientName: "",
        bloodGroup: "",
        units: "",
        hospital: "",
        contact: "",
        urgency: "High"
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setErrors({
            ...errors,
            [e.target.name]: ""
        });
    };

    const validateForm = () => {

        let newErrors = {};

        // Patient Name Validation
        if (!formData.patientName.trim()) {
            newErrors.patientName = "Patient name is required";
        } else if (!/^[A-Za-z ]+$/.test(formData.patientName)) {
            newErrors.patientName = "Only letters are allowed";
        }

        // Blood Group Validation
        if (!formData.bloodGroup) {
            newErrors.bloodGroup = "Please select a blood group";
        }

        // Units Validation
        if (!formData.units) {
            newErrors.units = "Units required";
        } else if (parseInt(formData.units) <= 0) {
            newErrors.units = "Units must be greater than 0";
        }

        // Hospital Validation
        if (!formData.hospital.trim()) {
            newErrors.hospital = "Hospital name is required";
        }

        // Contact Validation
        if (!formData.contact.trim()) {
            newErrors.contact = "Contact number is required";
        } else if (!/^[0-9]{10}$/.test(formData.contact)) {
            newErrors.contact = "Enter a valid 10-digit mobile number";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/api/emergency-request/",
                {
                    patient_name: formData.patientName,
                    blood_group: formData.bloodGroup,
                    units: formData.units,
                    hospital: formData.hospital,
                    contact: formData.contact,
                    urgency: formData.urgency
                }
            );

            setRequest(response.data.data);

            alert("Emergency Alert Sent To All Donors");

            setFormData({
                patientName: "",
                bloodGroup: "",
                units: "",
                hospital: "",
                contact: "",
                urgency: "High"
            });

        } catch (error) {

            console.log(error.response?.data);

            alert("Unable To Send Alert");

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="emergency-container">

            <div className="emergency-form">

                <h2>🚨 Emergency Blood Request</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="patientName"
                        placeholder="Patient Name"
                        value={formData.patientName}
                        onChange={handleChange}
                    />
                    {errors.patientName && (
                        <p className="error-text">
                            {errors.patientName}
                        </p>
                    )}

                    <select
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleChange}
                    >
                        <option value="">
                            Select Blood Group
                        </option>

                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                    </select>
                    {errors.bloodGroup && (
                        <p className="error-text">
                            {errors.bloodGroup}
                        </p>
                    )}

                    <input
                        type="number"
                        name="units"
                        placeholder="Units Required"
                        value={formData.units}
                        onChange={handleChange}
                    />
                    {errors.units && (
                        <p className="error-text">
                            {errors.units}
                        </p>
                    )}

                    <input
                        type="text"
                        name="hospital"
                        placeholder="Hospital / Blood Bank Name"
                        value={formData.hospital}
                        onChange={handleChange}
                    />
                    {errors.hospital && (
                        <p className="error-text">
                            {errors.hospital}
                        </p>
                    )}

                    <input
                        type="tel"
                        name="contact"
                        placeholder="Emergency Contact Number"
                        value={formData.contact}
                        onChange={handleChange}
                        maxLength="10"
                    />
                    {errors.contact && (
                        <p className="error-text">
                            {errors.contact}
                        </p>
                    )}

                    <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleChange}
                    >
                        <option value="High">
                            High
                        </option>

                        <option value="Critical">
                            Critical
                        </option>
                    </select>

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {
                            loading
                                ? "Sending Alert..."
                                : "Send Emergency Request"
                        }
                    </button>

                </form>

            </div>

            {request && (

                <div className="request-card">

                    <h3>🚨 Emergency Alert Created</h3>

                    <p>
                        <strong>Patient:</strong> {request.patient_name}
                    </p>

                    <p>
                        <strong>Blood Group:</strong> {request.blood_group}
                    </p>

                    <p>
                        <strong>Units Needed:</strong> {request.units}
                    </p>

                    <p>
                        <strong>Hospital:</strong> {request.hospital}
                    </p>

                    <p>
                        <strong>Contact:</strong> {request.contact}
                    </p>

                    <p>
                        <strong>Priority:</strong> {request.urgency}
                    </p>

                    <div className="alert-status">
                        Notification Sent to Donors ✅
                    </div>

                </div>

            )}

        </div>
    );
}

export default Emergency;
