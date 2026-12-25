import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function BecomeDonor() {

    const [card, setCard] = useState(null);
    const [hospitals, setHospitals] = useState([]);

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        age: "",
        bloodGroup: "",
        area: "",
        hospital: "",
        donationDate: ""

    });

    useEffect(() => {

        axios
            .get(
                "http://127.0.0.1:8000/api/hospitals/"
            )
            .then((res) => {

                setHospitals(res.data);

            })
            .catch((err) => {

                console.log(err);

            });

    }, []);
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

    e.preventDefault();

    const donorId =
        "LL-" + Math.floor(Math.random() * 100000);

    try {

        await axios.post(
            "http://127.0.0.1:8000/api/become-donor/",
            {
                name: formData.name,
                email: formData.email,
                age: formData.age,
                blood_group: formData.bloodGroup,
                area: formData.area,
                hospital: formData.hospital,
                donation_date: formData.donationDate
            }
        );

        setCard({
            ...formData,
            donorId
        });

        alert("Donor Slot Booked Successfully");

    } catch (error) {

        console.log(error.response?.data);

        alert("Unable to Save Donor");
    }
};

    return (
        <div className="donor-container">

            <div className="donor-form">

                <h2>🩸 Become a Donor</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="bloodGroup"
                        onChange={handleChange}
                        required
                    >
                        <option value="">
                            Select Blood Group
                        </option>

                        <option>A+</option>
                        <option>A-</option>
                        <option>B+</option>
                        <option>B-</option>
                        <option>AB+</option>
                        <option>AB-</option>
                        <option>O+</option>
                        <option>O-</option>
                    </select>

                    <input
                        type="text"
                        name="area"
                        placeholder="Your Area"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="hospital"
                        onChange={handleChange}
                        required
                    >
                        <option value="">
                            Select Hospital
                        </option>

                        {
                            hospitals.map((hospital) => (
                                <option
                                    key={hospital.id}
                                    value={hospital.hospital_name}
                                >
                                    {hospital.hospital_name}
                                </option>
                            ))
                        }

                    </select>

                    <input
                        type="date"
                        name="donationDate"
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Generate Donor Card
                    </button>

                </form>
            </div>

            {card && (

                <div className="donor-card">

                    <h3>🩸 LifeLink Donor Card</h3>

                    <p>
                        <strong>ID:</strong> {card.donorId}
                    </p>

                    <p>
                        <strong>Name:</strong> {card.name}
                    </p>
                    <p>
                        <strong>Email:</strong> {card.email}
                    </p>

                    <p>
                        <strong>Age:</strong> {card.age}
                    </p>

                    <p>
                        <strong>Blood Group:</strong>
                        {" "}
                        {card.bloodGroup}
                    </p>

                    <p>
                        <strong>Area:</strong>
                        {" "}
                        {card.area}
                    </p>

                    <p>
                        <strong>Hospital:</strong>
                        {" "}
                        {card.hospital}
                    </p>

                    <p>
                        <strong>Donation Date:</strong>
                        {" "}
                        {card.donationDate}
                    </p>

                    <div className="slot">
                        Slot Status: Confirmed ✅
                    </div>
                    <button
                        className="download-btn"
                        onClick={() => window.print()}
                    >
                        Download Card 📥
                    </button>

                </div>

            )}

        </div>
    );
}

export default BecomeDonor;