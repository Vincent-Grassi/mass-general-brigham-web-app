import { Card, CardContent } from '@/components/ui/card.tsx';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';
import { SparklesCore } from '@/components/ui/sparkles.tsx';

export function LargeCarousel() {
    const carouselItems = ['Hospital', 'Services', 'Navigation'];
    const carouselImages = ['/hospitalfront.jpeg', '/homepage-service.jpg', '/homepage-map.jpg'];
    const colors = ['#F29F05', '#38bdf8', '#38bdf8'];

    const autoplay = React.useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));

    return (
        <div className="flex justify-center">
            <Carousel
                opts={{ startIndex: 2, loop: true }}
                plugins={[autoplay.current]}
                className="w-full h-full"
            >
                <CarouselContent>
                    {carouselItems.map((_, index) => (
                        <CarouselItem key={index} className="basis-auto w-full h-100">
                            <Card
                                style={{ backgroundImage: `url(${carouselImages[index]})` }}
                                className="w-full h-full bg-cover bg-center"
                            >
                                <CardContent className="relative flex items-center justify-center h-full p-6">
                                    <div className="h-[40rem] w-full flex flex-col items-center justify-center overflow-hidden rounded-md">
                                        <h1 className="md:text-7xl text-3xl lg:text-9xl font-bold text-center text-white relative z-20">
                                            {carouselItems[index]}
                                        </h1>
                                        <div className="w-[100rem] h-40 relative mt-6">
                                            {/* Gradients */}
                                            <div className="absolute inset-x-50 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
                                            <div className="absolute inset-x-50 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
                                            <div className="absolute inset-x-150 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
                                            <div className="absolute inset-x-150 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

                                            {/* Core component */}
                                            <SparklesCore
                                                background="transparent"
                                                minSize={1}
                                                maxSize={2}
                                                particleDensity={1200}
                                                className="w-full h-full"
                                                particleColor={colors[index]}
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    );
}
