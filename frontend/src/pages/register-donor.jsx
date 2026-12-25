
import React, { useState } from "react";
import axios from "axios";

function Donor() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        age: "",
        blood_group: "",
        area: "",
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

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        } else if (!/^[A-Za-z ]+$/.test(formData.name)) {
            newErrors.name = "Only letters are allowed";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
        ) {
            newErrors.email = "Enter a valid email";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^[0-9]{10}$/.test(formData.phone)) {
            newErrors.phone = "Phone number must be exactly 10 digits";
        }
        
        if (!formData.age) {
            newErrors.age = "Age is required";
        } else if (Number(formData.age) < 18) {
            newErrors.age = "Age must be 18 or above";
        }

        if (!formData.blood_group) {
            newErrors.blood_group = "Please select a blood group";
        }
       
        if (!formData.area.trim()) {
            newErrors.area = "Area is required";
        }
        
        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password =
                "Password must be at least 6 characters";
        }

        
        if (!formData.confirm_password) {
            newErrors.confirm_password =
                "Confirm password is required";
        } else if (
            formData.password !== formData.confirm_password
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
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            age: formData.age,
            blood_group: formData.blood_group,
            area: formData.area,
            password: formData.password
        };

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/api/register-donor/",
                data
            );

            alert("Donor Registered Successfully");
            console.log(response.data);

            setFormData({
                name: "",
                email: "",
                phone: "",
                age: "",
                blood_group: "",
                area: "",
                password: "",
                confirm_password: ""
            });

            setErrors({});
            document.querySelector("form").reset();

        } catch (error) {

            console.log(error.response?.data);

            alert("Registration Failed");
        }
    };

    return (
        <div className="register-container">

            <div className="register-card">

                <h2>🩸 Donor Registration</h2>

                <form onSubmit={handleSubmit} autoComplete="off">

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && (
                        <p className="error-text">
                            {errors.name}
                        </p>
                    )}

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="off"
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
                         autoComplete="off"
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

                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        min="18"
                        max="100"
                        onChange={(e) => {
                            const value = e.target.value;

                            if (value === "" || (value >= 18 && value <= 100)) {
                                setFormData({
                                    ...formData,
                                    age: value
                                });
                            }
                        }}
                    />
                    {errors.age && (
                        <p className="error-text">
                            {errors.age}
                        </p>
                    )}

                    <select
                        name="blood_group"
                        value={formData.blood_group}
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
                    {errors.blood_group && (
                        <p className="error-text">
                            {errors.blood_group}
                        </p>
                    )}

                    <input
                        type="text"
                        name="area"
                        placeholder="Area"
                        value={formData.area}
                        onChange={handleChange}
                    />
                    {errors.area && (
                        <p className="error-text">
                            {errors.area}
                        </p>
                    )}

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="new-password"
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
                        value={formData.confirm_password}
                        onChange={handleChange}
                        autoComplete="new-password"
                    />
                    {errors.confirm_password && (
                        <p className="error-text">
                            {errors.confirm_password}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="register-btn"
                    >
                        Register Donor
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Donor;

