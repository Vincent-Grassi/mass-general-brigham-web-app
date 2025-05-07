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
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
export function LargeCarousel(): JSX.Element {
    const carouselItems: string[] = ['Hospital', 'Services', 'Navigation'];
    const carouselImages: string[] = [
        '/hospitalfront.jpeg',
        '/homepage-service.jpg',
        '/homepage-map.jpg',
    ];
    const autoplay = React.useRef(Autoplay({ delay: 6000, stopOnInteraction: false }));
    // If we ever want to bring up the blue highlight bar
    // <div className="absolute inset-x-50 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
    // <div className="absolute inset-x-50 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
    // <div className="absolute inset-x-150 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
    // <div className="absolute inset-x-150 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
    return (
        <div className="flex justify-center">
            <Carousel
                opts={{ startIndex: 2, loop: true }}
                plugins={[autoplay.current]}
                className="w-full h-full"
            >
                <CarouselContent>
                    {carouselItems.map(
                        (_: string, index: number): JSX.Element => (
                            <CarouselItem key={index} className="basis-auto w-full h-100">
                                <Card
                                    style={{ backgroundImage: `url(${carouselImages[index]})` }}
                                    className="w-full h-full bg-cover bg-center pt-12"
                                >
                                    <CardContent className="relative flex items-center justify-center h-full p-6">
                                        <div className="h-full w-full flex flex-col items-end justify-center text-right">
                                            <h1 className="md:text-7xl text-3xl lg:text-9xl font-bold text-center text-white relative z-20">
                                                {carouselItems[index]}
                                            </h1>
                                            <div className="w-[100rem] h-40 relative mt-6"></div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </CarouselItem>
                        )
                    )}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    );
}

export function HomePageCarousel(): JSX.Element {
    const carouselItems1: string[] = ['Welcome to', 'Seek Help', 'Find your way to'];
    const carouselItems2: string[] = ['Brigham and', 'From', 'Brigham and'];
    const carouselItems3: string[] = ["Women's Hospital", 'Our Staff', "Women's Hospital"];
    const carouselButton: string[] = ['Login', 'Request', 'Start Navigating'];
    const carouselImages: string[] = [
        '/hospitalfront.jpeg',
        '/homepage-service.jpg',
        '/homepage-map.jpg',
    ];
    const autoplay = React.useRef(Autoplay({ delay: 6000, stopOnInteraction: false }));
    // If we ever want to bring up the blue highlight bar
    // <div className="absolute inset-x-50 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
    // <div className="absolute inset-x-50 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
    // <div className="absolute inset-x-150 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
    // <div className="absolute inset-x-150 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
    const navigate = useNavigate();
    const carouselLinks: string[] = ['/login', '/service-request', '/directory'];
    const handleClick = (index: number) => {
        navigate(carouselLinks[index]);
    };
    return (
        <div className="flex justify-center">
            <Carousel
                opts={{ startIndex: 0, loop: true }}
                plugins={[autoplay.current]}
                className="w-full h-full relative"
            >
                <CarouselContent>
                    {carouselItems1.map((_: string, index: number) => (
                        <CarouselItem key={index} className="w-full h-125">
                            <Card
                                style={{
                                    backgroundImage: `linear-gradient(to right,rgba(255,255,255,0) 30%, #033F73 75%) ,url(${carouselImages[index]})`,
                                }}
                                className="w-full h-full bg-cover bg-center relative overflow-visible rounded-none"
                            >
                                <div className="absolute top-0 left-0 w-full h-[12px] z-10" />
                                <CardContent className="relative flex items-center justify-end h-full p-6">
                                    <div className="h-full w-full flex flex-col items-end justify-center text-right pr-10">
                                        <h1 className="md:text-3xl text-5xl lg:text-6xl font-medium text-center text-[#FFFFFF] relative z-20">
                                            {carouselItems1[index]}
                                        </h1>
                                        <h2 className="md:text-3xl text-5xl lg:text-6xl font-medium text-center text-[#FFFFFF] relative z-20">
                                            {carouselItems2[index]}
                                        </h2>
                                        <h3 className="md:text-3xl text-5xl lg:text-6xl font-medium text-center text-[#FFFFFF] relative z-20">
                                            {carouselItems3[index]}
                                        </h3>
                                        <div className="pt-8">
                                            <Button
                                                className="bg-accent text-black hover:accent"
                                                size="lg"
                                                onClick={() => handleClick(index)}
                                            >
                                                {carouselButton[index]}
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                                <div className="absolute bottom-0 left-0 w-full h-[12px] bg-[#F2C063] z-10" />
                            </Card>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute top-1/2 left-4 z-50 -translate-y-1/2 bg-white/50 hover:bg-accent" />
                <CarouselNext className="absolute top-1/2 right-4 z-50 -translate-y-1/2 bg-white/50 hover:bg-accent" />
            </Carousel>
        </div>
    );
}
