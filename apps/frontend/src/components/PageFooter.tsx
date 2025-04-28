import React from 'react';
import { Label } from '@/components/ui/label';

const PageFooter: React.FC = (): JSX.Element => {
    return (
        <footer className="bg-primary text-white py-8 mt-10 border-b-10 border-accent">
            <div className="px-4 flex flex-col md:flex-row items-start justify-between gap-10">
                <img src="/logo-symbol2.png" alt="Hosital Logo Symbol" className="h-50 w-auto" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 text-sm w-full">
                    <div>
                        <Label className="text-white text-base block mb-1">
                            Brigham and Women’s Hospital
                        </Label>
                        <p>
                            75 Francis Street
                            <br />
                            Boston, MA 02115
                            <br />
                            (617) 732-5500
                        </p>
                    </div>
                    <div>
                        <Label className="text-white text-base block mb-1">
                            Brigham and Women’s Faulkner Hospital
                        </Label>
                        <p>
                            1153 Centre Street
                            <br />
                            Jamaica Plain, MA 02130
                            <br />
                            617-983-7000
                        </p>
                    </div>
                    <div>
                        <Label className="text-white text-base block mb-1">
                            Mass General Brigham Healthcare Center (Chestnut Hill)
                        </Label>
                        <p>
                            850 Boylston Street
                            <br />
                            Chestnut Hill, MA 02467
                            <br />
                            800-294-9999
                        </p>
                    </div>
                    <div>
                        <Label className="text-white text-base block mb-1">
                            Dana-Farber Brigham Cancer Center at Foxborough
                        </Label>
                        <p>
                            22 Patriot Place
                            <br />
                            Boston, MA 02115
                            <br />
                            617-732-5500
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default PageFooter;
