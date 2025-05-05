import React from 'react';
import { HomePageCarousel } from '@/components/WholeScreenCarousel.tsx';
import { StaticChestnutDirCard } from '@/components/StaticChestnutDirCard.tsx';
import { StaticFaulknerDirCard } from '@/components/StaticFaulknerDirCard.tsx';
import { StaticPatriotDirCard } from '@/components/StaticPatriotDirCard.tsx';
import { StaticMainCampusDirCard } from '@/components/StaticMainCampusDirCard.tsx';
import SpeechToText from '@/components/SpeechToText.tsx';
import ASLReader from '@/components/PhotageCapture.tsx';

const ExamplePage: () => JSX.Element = () => {
    return (
        <div className="min-h-screen bg-gradient-to-r from-[#F2F2F2] via-[#d9e4f5] to-[#B8C6D9]">
            <HomePageCarousel />
            <br />
            <div className="flex justify-center">
                <h1 className="font-bold text-[#122140] text-3xl pt-2 pb-2 text-center">
                    Learn More About Our Locations
                </h1>
            </div>
            <div className="mx-auto px-10 py-8">
                <div className="flex flex-wrap gap-10 justify-center w-full">
                    <StaticChestnutDirCard />
                    <StaticFaulknerDirCard />
                    <StaticPatriotDirCard />
                    <StaticMainCampusDirCard />
                    <ASLReader />
                </div>
            </div>
        </div>
    );
};

export default ExamplePage;
