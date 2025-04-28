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
        <div className="p-10">
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mb-12">
                <img
                    src="/aboutUsHeader.png"
                    alt="Team Banner"
                    className="w-full h-125 object-cover"
                />
            </div>
            <div className="flex flex-wrap justify-center gap-6">
                <ClaireCard />
                <AngelaCard />
                <KaitoCard />
                <AditriCard />
                <DominicCard />
                <CraigCard />
                <NathanielCard />
                <ZahraCard />
                <VincentCard />
                <JacobCard />
            </div>
            <div className="mt-12">
                <MarqueeDemo />
            </div>
        </div>
    );
};

export default AboutUs;
