
import React, { useState } from "react";
import axios from "axios";

function Hospital() {

    const [formData, setFormData] = useState({
        hospital_name: "",
        email: "",
        phone: "",
        address: "",
        password: "",
        confirm_password: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const validateForm = () => {

        let newErrors = {};

        // Hospital Name
        if (!formData.hospital_name.trim()) {
            newErrors.hospital_name =
                "Hospital Name is required";
        }

        // Email
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
                formData.email
            )
        ) {
            newErrors.email =
                "Please enter a valid email address";
        }

        // Phone Number
        if (!formData.phone.trim()) {
            newErrors.phone =
                "Phone number is required";
        } else if (
            !/^[0-9]{10}$/.test(formData.phone)
        ) {
            newErrors.phone =
                "Phone number must be exactly 10 digits";
        }

        // Address
        if (!formData.address.trim()) {
            newErrors.address =
                "Address is required";
        }

        // Password
        if (!formData.password) {
            newErrors.password =
                "Password is required";
        } else if (
            formData.password.length < 6
        ) {
            newErrors.password =
                "Password must be at least 6 characters";
        }

        // Confirm Password
        if (!formData.confirm_password) {
            newErrors.confirm_password =
                "Confirm Password is required";
        } else if (
            formData.password !==
            formData.confirm_password
        ) {
            newErrors.confirm_password =
                "Passwords do not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const data = {
            hospital_name: formData.hospital_name,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            password: formData.password
        };

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/api/register-hospital/",
                data
            );

            alert(
                "Hospital Registered Successfully"
            );

            console.log(response.data);

            setFormData({
                hospital_name: "",
                email: "",
                phone: "",
                address: "",
                password: "",
                confirm_password: ""
            });

            setErrors({});

        } catch (error) {

            console.log(
                error.response?.data
            );

            alert("Registration Failed");
        }
    };

    return (
        <div className="register-container">

            <div className="register-card">

                <h2>
                    🏥 Hospital Registration
                </h2>

                <form onSubmit={handleSubmit} autoComplete="off">

                    <input
                        type="text"
                        name="hospital_name"
                        placeholder="Hospital Name"
                        value={
                            formData.hospital_name
                        }
                        onChange={handleChange}
                    />
                    {errors.hospital_name && (
                        <p className="error-text">
                            {
                                errors.hospital_name
                            }
                        </p>
                    )}

                    <input
    type="email"
    name="email"
    placeholder="Email"
    value={formData.email}
    onChange={handleChange}
    autoComplete="new-email"
    required
/>
                    {errors.email && (
                        <p className="error-text">
                            {errors.email}
                        </p>
                    )}

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        maxLength={10}
                        onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            setFormData({
                                ...formData,
                                phone: value
                            });
                        }}
                    />
                    {errors.phone && (
                        <p className="error-text">
                            {errors.phone}
                        </p>
                    )}

                    <textarea
                        name="address"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                    />
                    {errors.address && (
                        <p className="error-text">
                            {errors.address}
                        </p>
                    )}

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={
                            formData.password
                        }
                        onChange={handleChange}
                        autoComplete="new-password"
                        required
                    />
                    {errors.password && (
                        <p className="error-text">
                            {errors.password}
                        </p>
                    )}

                    <input
                        type="password"
                        name="confirm_password"
                        placeholder="Confirm Password"
                        value={
                            formData.confirm_password
                        }
                        onChange={handleChange}
                    />
                    {errors.confirm_password && (
                        <p className="error-text">
                            {
                                errors.confirm_password
                            }
                        </p>
                    )}

                    <button
                        type="submit"
                        className="register-btn"
                    >
                        Register Hospital
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Hospital;

