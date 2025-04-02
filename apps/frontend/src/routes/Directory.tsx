import React from 'react';
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area"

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
        <div className="flex h- w-screen"> {/* Overall Container*/}
            <ScrollArea className="w-[30%] bg-sky-50 p-[20px] h-screen overflow-auto"> {/* Sidebar*/}
                <div>
                    {places.map((place) => (
                        <>
                            <div key={place}>
                                <button
                                    className=" hover:bg-gray-400 w-full p-[10px] bg-sky-500/35 text-[white] cursor-pointer"
                                    onClick={() => setSelected(place)}>  {/* Set selected to Place*/}
                                    {place} {/* Name on Button*/}
                                </button> {/* Button*/}
                            </div>
                        </>
                    ))}
                </div>
            </ScrollArea>
            <div className="flex-[1] flex justify-center text-sky-500/35 text-center items-center text-[24px]">
                <p>{selected}</p> {/* Display the value of selected*/}
            </div>
        </div>
    )
};

export default Directory;