import React from 'react';
import { BentoGridItem } from '@/components/ui/bento-grid.tsx';
import { IconClipboardCopy } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

export function ServiceRequestGrid(): JSX.Element {
    return (
        <div className="grid grid-cols-4 gap-6 max-w-[1240px] mx-auto">
            {items.map((item, i: number) => (
                <BentoGridItem
                    key={i}
                    title={item.title}
                    description={item.description}
                    header={item.header}
                    icon={item.icon}
                    className="max-w-[300px] max-h-[300px] text-primary border-4 rounded-xl border-primary
                    shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300"
                />
            ))}
        </div>
    );
}
const items = [
    {
        title: <span className="text-primary">Language Interpreter Request</span>,
        description: (
            <span className="text-primary">Request a language interpreter for a patient </span>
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
        icon: <IconClipboardCopy className="h-4 w-4 text-accent" />,
    },
    {
        title: <span className="text-primary">Maintenance Request</span>,
        description: (
            <span className="text-primary">Request maintenance for hospital equipment</span>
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
                    className="max-h-full max-w-full object-fit"
                    //rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-accent" />,
    },
    {
        title: <span className="text-primary">Security Request</span>,
        description: <span className="text-primary">Request hospital security for help</span>,
        header: (
            <Link
                to="/security-form"
                className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
            >
                <img
                    src="/security.png"
                    loading="lazy"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit"
                    //rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-accent" />,
    },
    {
        title: <span className="text-primary">Sanitation Request</span>,
        description: (
            <span className="text-primary">Request a location in the hospital to be sanitized</span>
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
                    className="max-h-full max-w-full object-fit mt-2"
                    // rounded-lg transition-transform duration-300 hover:scale-117 hover:border-0 hover:shadow-none
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-accent" />,
    },
    {
        title: <span className="text-primary">Language Interpreter Request</span>,
        description: (
            <span className="text-primary">Request a language interpreter for a patient</span>
        ),
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    loading="lazy"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-accent" />,
    },
    {
        // Form some reason I need to set color in span individually and cant do it from the bento item class
        title: <span className="text-primary">Language Interpreter Request</span>,
        description: (
            <span className="text-primary">Request a language interpreter for a patient</span>
        ),
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    loading="lazy"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-accent" />,
    },
    {
        title: <span className="text-primary">Language Interpreter Request</span>,
        description: (
            <span className="text-primary">Request a language interpreter for a patient</span>
        ),
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    loading="lazy"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-accent" />,
    },
];
