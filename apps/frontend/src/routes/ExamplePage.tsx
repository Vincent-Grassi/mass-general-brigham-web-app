import React from 'react';
import { HomePageCarousel } from '@/components/WholeScreenCarousel.tsx';
import { StaticChestnutDirCard} from "@/components/StaticChestnutDirCard.tsx";
import { StaticFaulknerDirCard} from "@/components/StaticFaulknerDirCard.tsx";
import { StaticPatriotDirCard} from "@/components/StaticPatriotDirCard.tsx";

const ExamplePage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-r from-[#F2F2F2] via-[#d9e4f5] to-[#B8C6D9]">
            <HomePageCarousel />
            <br />
            <div className="flex justify-center">
                <h1 className="font-bold text-3xl pb-4 text-center">
                    Learn more about our locations
                </h1>
            </div>
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-wrap justify-center gap-6">
                    <StaticChestnutDirCard />
                    <StaticFaulknerDirCard />
                    <StaticPatriotDirCard />
                </div>
            </div>
        </div>
    );
};

export default ExamplePage;
