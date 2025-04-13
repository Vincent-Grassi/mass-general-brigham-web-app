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
export function LargeCarousel() {
    const carouselItems = ['Hospital', 'Services', 'Navigation'];
    const carouselImages = ['/hospitalfront.jpeg', '/homepage-service.jpg', '/homepage-map.jpg'];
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
                    {carouselItems.map((_, index) => (
                        <CarouselItem key={index} className="basis-auto w-full h-100">
                            <Card
                                style={{ backgroundImage: `url(${carouselImages[index]})` }}
                                className="w-full h-full bg-cover bg-center pt-12 pt-12"
                            >
                                <CardContent className="relative flex items-center justify-center h-full p-6">
                                    <div className="h-[40rem] w-full flex flex-col items-center justify-center overflow-hidden rounded-md">
                                        <h1 className="md:text-7xl text-3xl lg:text-9xl font-bold text-center text-white relative z-20">
                                            {carouselItems[index]}
                                        </h1>
                                        <div className="w-[100rem] h-40 relative mt-6"></div>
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

export function HomePageCarousel() {
    const carouselItems1 = ['Welcome to', 'Seek ', 'Find your way to'];
    const carouselItems2 = ['Brigham and', 'Help From', 'Brigham and'];
    const carouselItems3 = ['Womens Hospital', 'Our Staff', 'Womens Hospital'];
    const carouselButton = ['Login', 'Request', 'Navigate'];
    const carouselImages = ['/hospitalfront.jpeg', '/homepage-service.jpg', '/homepage-map.jpg'];
    const autoplay = React.useRef(Autoplay({ delay: 6000, stopOnInteraction: false }));
    // If we ever want to bring up the blue highlight bar
    // <div className="absolute inset-x-50 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
    // <div className="absolute inset-x-50 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
    // <div className="absolute inset-x-150 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
    // <div className="absolute inset-x-150 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
    const navigate = useNavigate();
    const carouselLinks = ['/login', '/service-request', '/directory'];
    const handleClick = (index: number) => {
        navigate(carouselLinks[index]);
    };
    return (
        <div className="flex justify-center">
            <Carousel
                opts={{ startIndex: 0, loop: true }}
                plugins={[autoplay.current]}
                className="w-full h-full"
            >
                <CarouselContent>
                    {carouselItems1.map((_, index) => (
                        <CarouselItem key={index} className="basis-auto w-full h-100">
                            <Card
                                style={{
                                    backgroundImage: `linear-gradient(to right,rgba(255,255,255,0) 30%, #033F73 75%) ,url(${carouselImages[index]})`,
                                }}
                                className="w-full h-full bg-cover bg-center relative overflow-visible"
                            >
                                <div className="absolute top-0 left-0 w-full h-[12px] bg-[#F2C063] z-10" />
                                <CardContent className="relative flex items-center justify-end h-full p-6">
                                    <div className="h-[40rem] w-fit flex flex-col items-end justify-center overflow-hidden rounded-md text-right">
                                        <h1 className="md:text-3xl text-5xl lg:text-6xl  font-medium text-center text-[#FFFFFF] relative z-20">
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
                                                className="bg-[#F2C063] text-black hover:bg-[#F2C063]"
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
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    );
}
