import React from 'react';
import  { ClaireCard } from "../components/teamCards/ClaireCard.tsx";
import { AngelaCard } from "../components/teamCards/AngelaCard.tsx";
import { KaitoCard} from "@/components/teamCards/KaitoCard.tsx";
import { AditriCard} from "@/components/teamCards/AditriCard.tsx";
import { DominicCard} from "@/components/teamCards/DominicCard.tsx";
import { CraigCard } from "@/components/teamCards/CraigCard.tsx";
import { NathanielCard} from "@/components/teamCards/NathanielCard.tsx";
import { ZahraCard } from "@/components/teamCards/ZahraCard.tsx";
import { VincentCard } from "@/components/teamCards/VincentCard.tsx";
import { JacobCard} from "@/components/teamCards/JacobCard.tsx";
import {MarqueeDemo} from "@/components/Marquees.tsx";

const AboutUs = () => {
    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-8 text-center">About Us</h1>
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
