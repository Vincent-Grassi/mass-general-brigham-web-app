import React from 'react';
import { useState } from "react";
import './directory.css'

const Directory = () => {
    const [selected, setSelected] = useState(String);
    const places = [
        "Allergy and Clinical Immunology",
        "Backup Child Care Center",
        "Bringham Obstetrics and Gynecology Group",
        "Bringham Physicians Group",
        "Brignham Psychiatric Specialities",
        "Center for Pain Medicine",
        "Crohn's and Colitis Center",
        "Endoscopy Center",
        "Gretchen S. and Edward A. Fish Center for Women's Health",
        "Laboratory",
        "Multi-Speciality Clinic",
        "Osher Clinical Center for Integrative Health",
        "Patient Financial Services",
        "Pharmacy",
        "Radiology",
        "Radiology, MRI/CT scan",
        "Rehabilitation Services"
    ];
    return (
        <div className="directory-container">
            <div className="directory-sidebar">
                <ul>
                    {places.map((place) => (
                        <li
                            className="list-item"
                            key={place}> {/* Every Place in List*/}
                            <button
                                className="button"
                                onClick={() => setSelected(place)}>  {/* Set selected to Place*/}
                                {place} {/* Name on Button*/}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="display">
                <p>{selected}</p> {/* Display the value of selected*/}
            </div>
        </div>
    )
};

export default Directory;