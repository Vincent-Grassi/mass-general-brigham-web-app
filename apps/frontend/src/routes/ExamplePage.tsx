import React from 'react';
import { LargeCarousel } from '@/components/WholeScreenCarousel.tsx';
import { MarqueeDemo } from '@/components/Marquees.tsx';

const ExamplePage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-r from-[#F2F2F2] via-[#d9e4f5] to-[#B8C6D9]">
            <LargeCarousel />
            <MarqueeDemo />
        </div>
    );
};

export default ExamplePage;
