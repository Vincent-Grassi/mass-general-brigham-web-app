import React from 'react';
import { BentoGridItem } from '@/components/ui/bento-grid.tsx';
import { IconClipboardCopy } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

export function ServiceRequestGrid() {
    return (
        <div className="grid grid-cols-4 gap-4 max-w-[1240px] mx-auto ">
            {items.map((item, i: number) => (
                <BentoGridItem
                    key={i}
                    title={item.title}
                    description={item.description}
                    header={item.header}
                    icon={item.icon}
                    className="max-w-[300px] max-h-[300px] text-[#033F73] border-4 rounded-xl border-[#033F73]"
                />
            ))}
        </div>
    );
}
const items = [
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
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none"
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
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none"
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
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none"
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
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none"
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
    {
        title: <span className="text-[#033F73]">Language Interpreter Request</span>,
        description: (
            <span className="text-[#033F73]">Request a language interpreter for a patient</span>
        ),
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    loading="lazy"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
    {
        // Form some reason I need to set color in span individually and cant do it from the bento item class
        title: <span className="text-[#033F73]">Language Interpreter Request</span>,
        description: (
            <span className="text-[#033F73]">Request a language interpreter for a patient</span>
        ),
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    loading="lazy"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#F2C063]" />,
    },
    {
        title: <span className="text-[#033F73]">Language Interpreter Request</span>,
        description: (
            <span className="text-[#033F73]">Request a language interpreter for a patient</span>
        ),
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    loading="lazy"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-[#033F73]" />,
    },
];
