
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Login() {

    const [role, setRole] = useState("donor");
    useEffect(() => {
    setFormData({
        email: "",
        password: ""
    });
}, []);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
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

        // Email Validation
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        }
        else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
        ) {
            newErrors.email = "Enter a valid email address";
        }

        // Password Validation
        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        }
        else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        let url = "";

        if (role === "donor") {
            url = "http://127.0.0.1:8000/api/login-donor/";
        }
        else if (role === "hospital") {
            url = "http://127.0.0.1:8000/api/login-hospital/";
        }
        else {
            url = "http://127.0.0.1:8000/api/login-bloodbank/";
        }

        try {

            const response = await axios.post(
                url,
                formData
            );

            localStorage.setItem(
                "userName",
                response.data.name
            );

            localStorage.setItem(
                "userEmail",
                response.data.email
            );

            localStorage.setItem(
                "userRole",
                response.data.role
            );

            alert("Login Successful");
            setFormData({
    email: "",
    password: ""
});
            window.location.href = "/";

        }
        catch (error) {

            console.log(error);

            alert("Invalid Email or Password");
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h2>🔐 LifeLink Login</h2>

                <div className="role-selection">

                    <button
                        type="button"
                        className={role === "donor" ? "active" : ""}
                        onClick={() => setRole("donor")}
                    >
                        Donor
                    </button>

                    <button
                        type="button"
                        className={role === "hospital" ? "active" : ""}
                        onClick={() => setRole("hospital")}
                    >
                        Hospital
                    </button>

                    <button
                        type="button"
                        className={role === "bloodbank" ? "active" : ""}
                        onClick={() => setRole("bloodbank")}
                    >
                        Blood Bank
                    </button>

                </div>

                <form onSubmit={handleSubmit} autoComplete="off">

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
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
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                         autoComplete="off"
                    />

                    {errors.password && (
                        <p className="error-text">
                            {errors.password}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-btn"
                    >
                        Login as {role}
                    </button>

                </form>

                <p className="register-link">
                    Don't have an account?{" "}
                    <Link to="/donor">
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;

