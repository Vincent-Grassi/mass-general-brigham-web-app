import React from 'react';
import { ClaireCard } from '../components/teamCards/ClaireCard.tsx';
import { AngelaCard } from '../components/teamCards/AngelaCard.tsx';
import { KaitoCard } from '@/components/teamCards/KaitoCard.tsx';
import { AditriCard } from '@/components/teamCards/AditriCard.tsx';
import { DominicCard } from '@/components/teamCards/DominicCard.tsx';
import { CraigCard } from '@/components/teamCards/CraigCard.tsx';
import { NathanielCard } from '@/components/teamCards/NathanielCard.tsx';
import { ZahraCard } from '@/components/teamCards/ZahraCard.tsx';
import { VincentCard } from '@/components/teamCards/VincentCard.tsx';
import { JacobCard } from '@/components/teamCards/JacobCard.tsx';
import { MarqueeDemo } from '@/components/Marquees.tsx';

const AboutUs: () => JSX.Element = () => {
    return (
        <div className="pb-10">
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mb-12">
                <img
                    src="/aboutUsHeader.png"
                    alt="Team Banner"
                    className="w-full h-125 object-cover"
                />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
                <JacobCard />
                <ClaireCard />
                <DominicCard />
                <VincentCard />
                <ZahraCard />
                <AngelaCard />
                <NathanielCard />
                <CraigCard />
                <KaitoCard />
                <AditriCard />

            </div>
            <br />
            <div className="flex w-full h-64 rounded-lg overflow-hidden shadow-md transition-transform duration-300 ease-in-out hover:scale-102 hover:shadow-lg">
                <div className="w-1/2 overflow-hidden">
                    <img
                        src="/faulknerPic.jpg"
                        alt="Hospital"
                        className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                    />
                </div>

                <div className="w-1/2 bg-gray-50 flex flex-col justify-center p-8">
                    <h2 className="text-2xl font-bold mb-2">Thank you to Brigham and Women's Hospital</h2>
                    <p className="text-gray-700 mb-4">
                        We sincerely appreciate the support of the hospital and of their representative, Andrew Shinn.
                    </p>
                    <p className="text-sm text-gray-500">
                        Please note: The Brigham & Women’s Hospital maps and data used in this application are
                        copyrighted and provided for the sole use of educational purposes.
                    </p>
                </div>
            </div>



            <div className="mt-12">
                <MarqueeDemo />
            </div>


        </div>
    );
};

export default AboutUs;
