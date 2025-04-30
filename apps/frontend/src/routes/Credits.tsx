import React from 'react';
import { MagicBentoCard, MagicBentoGrid } from '@/components/ui/magic-bento-grid.tsx';
import { Layers, MapPinned, Paintbrush } from 'lucide-react';
import { Marquee } from '@/components/magicui/marquee.tsx';
import { cn } from '@/lib/utils.ts';
import { Card, CardContent } from '@/components/ui/card.tsx';

const Credits = () => {
    const tools = [
        {
            logo: <img src="/Postgresql_elephant.png" alt="PostgreSQL logo" />,
        },
        {
            logo: <img src="/Expressjs.png" alt="Express logo" />,
        },
        {
            logo: <img src="/React_logo.png" alt="React_logo" />,
        },
        {
            logo: <img src="/Node.js_logo.svg" alt="Node.js_logo" />,
        },
    ];
    const features = [
        {
            Icon: Layers,
            name: 'P.E.R.N. Tech Stack',
            description:
                'This website utilizes the PERN tech stack, including PostgreSQL, Express, React, and Node.js',
            href: 'https://www.geeksforgeeks.org/what-is-pern-stack/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span-1',
            background: (
                <Marquee
                    pauseOnHover
                    className="absolute top-10 [--duration:20s] [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] "
                >
                    {tools.map((f, idx) => (
                        <figure
                            key={idx}
                            className={cn(
                                'relative w-32 cursor-pointer overflow-hidden rounded-xl border p-4',
                                'border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]',
                                'dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]',
                                'transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none'
                            )}
                        >
                            {f.logo}
                        </figure>
                    ))}
                </Marquee>
            ),
        },
        {
            Icon: Paintbrush,
            name: 'Shadcn/ui Components',
            description:
                "This site utilizes Shadcn for the main bulk of it's component styling and functionality",
            href: 'https://ui.shadcn.com/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className=" absolute top-10 w-full h-full justify-items-center">
                    <img
                        src="/shadcn logo.png"
                        alt="shadcn/ui Components"
                        className="h-20 w-20 object-contain"
                    />
                </div>
            ),
        },
        {
            Icon: MapPinned,
            name: 'Google Maps API',
            description:
                'The comprehensive Google Maps API is used on our navigation page for routing to and from hospital locations. This API also provides information used within location search tools and directions output.',
            href: 'https://developers.google.com/maps',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className=" absolute w-full h-full justify-items-center">
                    <img
                        src="/google maps api logo.png"
                        alt="shadcn/ui Components"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
        {
            Icon: MapPinned,
            name: 'Google Maps API',
            description:
                'The comprehensive Google Maps API is used on our navigation page for routing to and from hospital locations. This API also provides information used within location search tools and directions output.',
            href: 'https://developers.google.com/maps',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className=" absolute w-full h-full justify-items-center">
                    <img
                        src="/google maps api logo.png"
                        alt="shadcn/ui Components"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
    ];

    return (
        <div className="p-10">
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mb-12">
                <img
                    src="/Credits%20hero.png"
                    alt="Team Banner"
                    className="w-full h-125 object-cover"
                />
            </div>
            <MagicBentoGrid>
                {features.map((feature, idx) => (
                    <MagicBentoCard key={idx} {...feature} />
                ))}
            </MagicBentoGrid>
        </div>
    );
};

export default Credits;
