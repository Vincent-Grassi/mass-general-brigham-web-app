import React, { useState, useEffect } from 'react';
import { BentoGridItem } from '@/components/ui/bento-grid.tsx';
import { IconClipboardCopy } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {API_ROUTES} from "common/src/constants.ts";

// will give specific pictures for our regular request types, if not defaults to another picture
const formImages: { [key: string]: string } = {
    'Language Interpreter': '/language.png',
    'Maintenance': '/maintenance.png',
    'Security': '/security.png',
    'Sanitation': '/sanitation.png',
    'Medical Equipment': '/syringe.png',
    'Patient Transport': '/ambulance.png',
    'Audio Visual': '/audio-visual2.png',
    'default': '/form.png',
};

export function ServiceRequestGrid() {
    const navigate = useNavigate();
    const [formTypes, setFormTypes] = useState<string[]>([]);

    // fetching
    useEffect(() => {
        axios
            .get<{ formType: string }[]>(API_ROUTES.FORM_CONSTRUCTOR)
            .then(({ data }) => {
                const unique = Array.from(new Set(data.map(d => d.formType)));
                setFormTypes(unique);
            })
            .catch(err => console.error('Failed to load form types:', err));
    }, []);

    // navigating to form
    const handleItemClick = (formType: string) => {
        navigate(`/forms/${formType}`);
    };

    return (
        <div>
            <div className="grid grid-cols-4 gap-6 max-w-[1240px] mx-auto">
                {formTypes.map((ft, i) => {
                    // for special request types that have pictures
                    const imageSrc = formImages[ft] || formImages['default'];
                    const description = `Request a ${ft} form`;

                    return (
                        <BentoGridItem
                            key={i}
                            title={<span className="text-[#033F73]">{ft}</span>}
                            description={<span className="text-[#033F73]">{description}</span>}
                            header={
                                <div
                                    className="w-full h-40 flex items-center justify-center rounded-xl bg-white cursor-pointer"
                                    onClick={() => handleItemClick(ft)}
                                >
                                    <img
                                        src={imageSrc}
                                        alt={`${ft} form`}
                                        className="max-h-full max-w-full object-fit mt-3"
                                    />
                                </div>
                            }
                            icon={<IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />}
                            className="max-w-[300px] max-h-[300px] text-[#033F73] border-4 rounded-xl border-[#033F73]
                                shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300"
                        />
                    );
                })}
            </div>
        </div>
    );
}

