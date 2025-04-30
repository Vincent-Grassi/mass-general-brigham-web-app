import React from 'react';
import { BentoGridItem } from '@/components/ui/bento-grid.tsx';
import { IconClipboardCopy } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

export function ServiceRequestGrid() {
    return (
        <div>
            <div className="grid grid-cols-4 gap-6 max-w-[1240px] mx-auto">
                {items1.map((item, i) => (
                    <BentoGridItem
                        key={i}
                        title={item.title}
                        description={item.description}
                        header={item.header}
                        icon={item.icon}
                        className="max-w-[300px] max-h-[300px] text-[#033F73] border-4 rounded-xl border-[#033F73]
                    shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300"
                    />
                ))}
            </div>
            <div className="grid grid-cols-3 py-4 max-w-[930px] gap-6 w-300 mx-auto justify-around">
                {items2.map((item, i) => (
                    <BentoGridItem
                        key={i}
                        title={item.title}
                        description={item.description}
                        header={item.header}
                        icon={item.icon}
                        className="max-w-[420px] max-h-[300px] text-[#033F73] border-4 rounded-xl border-[#033F73]
                    shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300"
                    />
                ))}
            </div>
        </div>
    );
}
const items1 = [
    {
        title: <span className="text-[#033F73]">Language Interpreter Request</span>,
        description: (
            <span className="text-[#033F73]">Request a language interpreter for a patient </span>
        ),
        header: (
            <Link
                to="/lang-form"
                className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
            >
                <img
                    src="/language.png"
                    loading="lazy"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit mt-3"
                    // rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
    {
        title: <span className="text-[#033F73]">Maintenance Request</span>,
        description: (
            <span className="text-[#033F73]">Request maintenance for hospital equipment</span>
        ),
        header: (
            <Link
                to="/maintenance-form"
                className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
            >
                <img
                    src="/maintenance.png"
                    loading="lazy"
                    alt="Maintenance Request Form"
                    className="max-h-full max-w-full object-fit"
                    //rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
    {
        title: <span className="text-[#033F73]">Security Request</span>,
        description: <span className="text-[#033F73]">Request hospital security for help</span>,
        header: (
            <Link
                to="/security-form"
                className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
            >
                <img
                    src="/security.png"
                    loading="lazy"
                    alt="Security Request Form"
                    className="max-h-full max-w-full object-fit"
                    //rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
    {
        title: <span className="text-[#033F73]">Sanitation Request</span>,
        description: (
            <span className="text-[#033F73]">
                Request a location in the hospital to be sanitized
            </span>
        ),
        header: (
            <Link
                to="/sanitation-form"
                className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
            >
                <img
                    src="/sanitation.png"
                    loading="lazy"
                    alt="Sanitation Request Form"
                    className="max-h-full max-w-full object-fit mt-2"
                    // rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
];

const items2 = [
    {
        title: <span className="text-[#033F73] items-end">Medical Equipment Request</span>,
        description: <span className="text-[#033F73]">Request Medical Equipment for Patient</span>,
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <Link
                    to="/equipment-form"
                    className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
                >
                    <img
                        src="/syringe.png"
                        loading="lazy"
                        alt="Equipment Request Form"
                        className="max-h-full max-w-full object-fit"
                    />
                </Link>
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
    {
        // Form some reason I need to set color in span individually and cant do it from the bento item class
        title: <span className="text-[#033F73]">Patient Transport Request</span>,
        description: <span className="text-[#033F73]">Request transportation for a patient</span>,
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <Link
                    to="/transport-form"
                    className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
                >
                    <img
                        src="/ambulance.png"
                        loading="lazy"
                        alt="Patient Transport Request Form"
                        className="max-h-full max-w-full object-fit"
                    />
                </Link>
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
    {
        title: <span className="text-[#033F73]">Audio Visual Request</span>,
        description: (
            <span className="text-[#033F73]">Request assistance with audio or visuals</span>
        ),
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <Link
                    to="/audio-visual-form"
                    className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
                >
                    <img
                        src="/audio-visual2.png"
                        loading="lazy"
                        alt="Audio Visual Request Form"
                        className="max-h-full max-w-full object-fit"
                    />
                </Link>
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
];
