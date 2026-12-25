import React, { useState, useEffect } from "react";
import axios from "axios";

function FindDonor() {

    const [donors, setDonors] = useState([]);
    const [searchBlood, setSearchBlood] = useState("");

    useEffect(() => {

        axios
            .get("http://127.0.0.1:8000/api/donors/")
            .then((res) => {

                setDonors(res.data);

            })
            .catch((err) => {

                console.log(err);

            });

    }, []);
    const deleteDonor = async (id) => {

        if (!window.confirm("Are you sure you want to delete this donor?")) {
            return;
        }

        try {

            await axios.delete(
                `http://127.0.0.1:8000/api/delete-donor/${id}/`
            );

            setDonors(
                donors.filter((donor) => donor.id !== id)
            );

            alert("Donor Deleted Successfully");

        } catch (error) {

            console.log(error);

            alert("Unable to Delete Donor");

        }
    };

    const filteredDonors = donors.filter((donor) =>
        donor.blood_group
            .toLowerCase()
            .includes(searchBlood.toLowerCase())
    );

    return (
        <div className="find-donor-container">

            <h2>🩸 Find Donor</h2>

            <input
                type="text"
                placeholder="Search Blood Group (A+, B+, O+)"
                value={searchBlood}
                onChange={(e) =>
                    setSearchBlood(e.target.value)
                }
                className="search-box"
            />

            <div className="donor-grid">

                {filteredDonors.map((donor) => (

                    <div
                        className="donor-card"
                        key={donor.id}

                    >
                        {/* <button
                            className="delete-btn"
                            onClick={() => deleteDonor(donor.id)}
                        >
                            Delete
                        </button> */}

                        <h3>{donor.name}</h3>

                        <p>
                            <strong>Blood Group:</strong>
                            {" "}
                            {donor.blood_group}
                        </p>

                        <p>
                            <strong>Area:</strong>
                            {" "}
                            {donor.area}
                        </p>

                        <p>
                            <strong>Email:</strong>
                            {" "}
                            {donor.email}
                        </p>

                        <p>
                            <strong>Phone:</strong>
                            {" "}
                            {donor.phone}
                        </p>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default FindDonor;