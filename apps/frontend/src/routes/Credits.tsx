import React from 'react';
import { MagicBentoCard, MagicBentoGrid } from '@/components/ui/magic-bento-grid.tsx';
import {
    Layers,
    MapPinned,
    Paintbrush,
    MapPlus,
    Sparkles,
    ListChecks,
    SpellCheck,
    Images,
    Github,
    Palette,
    ShieldCheck,
    ArrowDownUp,
} from 'lucide-react';
import { Marquee } from '@/components/magicui/marquee.tsx';
import { cn } from '@/lib/utils.ts';
import { Button } from '@/components/ui/button';
import { RetroGrid } from '@/components/ui/retro-grid.tsx';
import { Card, CardContent, CardHeader } from '@/components/ui/card.tsx';
import { MorphingText } from '@/components/ui/morphing-text.tsx';
import { IconCloud } from '@/components/ui/icon-cloud.tsx';
import {FeedbackDialog} from "@/components/FeedbackDialog.tsx";
// importing feedback dialog to show up on page

const Credits = () => {
    const icons = [
        {
            icon: <Layers />,
        },
        {
            icon: <MapPinned />,
        },
        {
            icon: <Paintbrush />,
        },
        {
            icon: <MapPlus />,
        },
        {
            icon: <Sparkles />,
        },
        {
            icon: <ListChecks />,
        },
        {
            icon: <SpellCheck />,
        },
        {
            icon: <Images />,
        },
    ];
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

    const texts = ['MagicUI', 'Moving', 'Components', 'On', 'This', 'Site', 'Make', 'It', 'Pop'];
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
                    className="absolute top-10 [--duration:20s] [mask-image:linear-gradient(to_top,transparent_20%,#000_100%)] "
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
            className: 'col-span-1 lg:col-span-1',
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
            Icon: MapPlus,
            name: 'Leaflet',
            description:
                'Leaflet is an open-source javascript library used to build mapping software, and enables this site to route users through our interactive interior hospital maps!',
            href: 'https://leafletjs.com/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className=" absolute w-full h-full justify-items-center">
                    <img
                        src="/Leaflet%20Logo.png"
                        alt="shadcn/ui Components"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
        {
            Icon: Sparkles,
            name: 'MagicUI',
            description:
                'MagicUI is a component library that extends off of Shadcn, Motion, React and Tailwind to provide fluid and engaging components for frontend UI features that make our site pop!',
            href: 'https://magicui.design/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className="absolute w-full h-full top-15 justify-items-center">
                    <MorphingText texts={texts} />
                </div>
            ),
        },
        {
            Icon: ListChecks,
            name: 'Vitest',
            description:
                'This site utilizes the open-source Vitest Testing Framework to more easily test backend features, so that theres no bugs when they reach you',
            href: 'https://vitest.dev/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className="scale-90 absolute w-full h-full justify-items-center">
                    <img
                        src="/vitest-logo-shadow.svg"
                        alt="vitest-logo"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
        {
            Icon: SpellCheck,
            name: 'Prettier',
            description:
                'Throughout the creation of this site, Prettier was used to ensure that all code was clean and easy to read',
            href: 'https://prettier.io/docs/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className="scale-60 absolute w-full h-full justify-items-center">
                    <img
                        src="/prettier-logo.svg"
                        alt="prettier-logo"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
        {
            Icon: Images,
            name: 'Lucide',
            description:
                'Lucide is an open-source library of icons that were used throughout this site for graphical design purposes',
            href: 'https://lucide.dev/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <Marquee pauseOnHover className="absolute top-8 [--duration:20s]] ">
                    {icons.map((f, idx) => (
                        <Button variant="ghost" className="w-35 h-35" key={idx}>
                            <div className="scale-350">{f.icon}</div>
                        </Button>
                    ))}
                </Marquee>
            ),
        },
        {
            Icon: Github,
            name: 'Github',
            description:
                'Github was extensively utilized throughout the creation of this site in order to maintain critical workflows across our team',
            href: 'https://github.com/cs3733-d25/team-a',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className="scale-50 absolute w-full h-full justify-items-center">
                    <img
                        src="/github-logo.svg"
                        alt="github-logo"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
        {
            Icon: Palette,
            name: 'Radix UI',
            description:
                'Radix UI was used throughout the frontend of this site in order to maintain a consistent and pleasing aesthetic across all pages',
            href: 'https://www.radix-ui.com/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className="scale-50 absolute w-full h-full justify-items-center">
                    <img
                        src="/radix-logo.png"
                        alt="radix-logo"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
        {
            Icon: ShieldCheck,
            name: 'Auth0',
            description:
                'Auth0 is a security and authorization service provided by Okta Inc. that is used on our site for secure logins and routing',
            href: 'https://auth0.com/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className="absolute w-full h-full justify-items-center">
                    <img
                        src="/auth0 logo.png"
                        alt="autho0 logo"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
        {
            Icon: ArrowDownUp,
            name: 'Auth0',
            description:
                'Axios is a promise-based HTTP client used on our site to communicate between frontend and backend components',
            href: 'https://axios-http.com/',
            cta: 'Click for more info',
            className: 'col-span-1 lg:col-span1',
            background: (
                <div className="absolute w-full h-full justify-items-center">
                    <img
                        src="/axios logo.png"
                        alt="axios logo"
                        className="h-70 w-80 object-contain"
                    />
                </div>
            ),
        },
    ];

    return (
        <div className="pb-10 px-2">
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
            <FeedbackDialog />
        </div>
    );
};

export default Credits;
