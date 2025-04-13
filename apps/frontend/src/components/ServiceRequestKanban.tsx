import React from 'react';
import { BentoGridItem } from '@/components/ui/bento-grid.tsx';
import { IconClipboardCopy } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

export function ServiceRequestGrid() {
    return (
        <div className="grid grid-cols-4 gap-4 max-w-[1240px] mx-auto">
            {items.map((item, i) => (
                <BentoGridItem
                    key={i}
                    title={item.title}
                    description={item.description}
                    header={item.header}
                    icon={item.icon}
                    className="max-w-[300px] max-h-[300px]"
                />
            ))}
        </div>
    );
}
const items = [
    {
        title: 'Language Interpreter Request',
        description: 'Request a language interpreter for a patient',
        header: (
            <Link
                to="/form"
                className="w-full h-40 flex items-center justify-center rounded-xl bg-white "
            >
                <img
                    src="/language.png"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-120 hover:border-0 hover:shadow-none"
                />
            </Link>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
        title: 'Maintenance Request',
        description: 'Request maintenance for hospital equipment',
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/maintenance.png"
                    alt="Maintenance Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-120 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
        title: 'Security Request',
        description: 'Request hospital security for help',
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/security.png"
                    alt="Security Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-120 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
        title: 'Sanitation Request',
        description: 'Request a location in the hospital to be sanitized',
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/sanitation.png"
                    alt="Sanitation Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-120 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
        title: 'Language Interpreter Request ',
        description: 'Request a language interpreter for a patient',
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-120 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
        title: 'Language Interpreter Request ',
        description: 'Request a language interpreter for a patient',
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-120 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
        title: 'Language Interpreter Request ',
        description: 'Request a language interpreter for a patient',
        header: (
            <div className="w-full h-40 flex items-center justify-center rounded-xl bg-white ">
                <img
                    src="/form.png"
                    alt="Interpreter Request Form"
                    className="max-h-full max-w-full object-fit  rounded-lg transition-transform duration-300 hover:scale-120 hover:border-0 hover:shadow-none"
                />
            </div>
        ),
        icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
];
