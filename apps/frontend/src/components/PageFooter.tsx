import React from 'react';

const PageFooter: React.FC = () => {
    return (
        <footer className="bg-[#033F73] text-[#FFFFFF] py-6 mt-10">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
                <img
                src="/logo-symbol.png"
                alt="Hosital Logo Symbol"
                className="h-40 w-auto"
                />
                <p>75 Francis Street
                    Boston, MA 02115
                    617-732-5500 </p>
            </div>
        </footer>
    );
};

export default PageFooter;