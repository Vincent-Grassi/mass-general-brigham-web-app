import React from 'react';
import { Label } from "@/components/ui/label"

const PageFooter: React.FC = () => {
    return (
        <footer className="bg-[#033F73] text-[#FFFFFF] py-6 mt-10 border-b-10 border-accent">
            <div className="px-4 flex flex-col md:flex-row items-start justify-between gap-10">
            <img
                src="/logo-symbol.png"
                alt="Hosital Logo Symbol"
                className="h-40 w-auto"
                />
            <div className="text-sm">
                <Label className="text-white text-lg block mr-270 mb-1 whitespace-nowrap">
                    Brigham and Women’s Hospital
                </Label>
                <p className="mr-270">
                    <span>75 Francis Street</span><br />
                    <span>Boston, MA 02115</span><br />
                    <span>617-732-5500</span>
                </p>
            </div>
            </div>
        </footer>
    );
};

export default PageFooter;