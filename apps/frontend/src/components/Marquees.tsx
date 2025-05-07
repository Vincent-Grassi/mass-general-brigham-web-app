import { cn } from '@/lib/utils';
import { Marquee } from '@/components/magicui/marquee';

const reviews = [
    {
        name: 'Kaito',
        username: '@Kaito',
        body: 'The navigating system of the map let me get to the right place!',
        img: 'https://avatar.vercel.sh/jack',
    },
    {
        name: 'Craig',
        username: '@craig',
        body: 'The csv function of this website sure is good!',
        img: 'https://avatar.vercel.sh/jill',
    },
    {
        name: 'Aditri',
        username: '@aditri',
        body: 'I requested a request and was offered help immediately',
        img: 'https://avatar.vercel.sh/john',
    },
    {
        name: 'Nathaniel',
        username: '@nathaniel',
        body: 'The maps on this website very well reflect the architecture of the building!',
        img: 'https://avatar.vercel.sh/jane',
    },
    {
        name: 'Vinny',
        username: '@vinny',
        body: 'I was able to check all the service request that I submitted!',
        img: 'https://avatar.vercel.sh/jenny',
    },
    {
        name: 'Angela',
        username: '@angela',
        body: "The website and it''s visuals amazed me!",
        img: 'https://avatar.vercel.sh/james',
    },
    {
        name: 'Jacob',
        username: '@jacob',
        body: 'The pathfinding on this website sure does work well!',
        img: 'https://avatar.vercel.sh/james',
    },
    {
        name: 'Dominic',
        username: '@dominic',
        body: 'Seems like all tasks were well coordinated when making this website!',
        img: 'https://avatar.vercel.sh/james',
    },
    {
        name: 'Zahra',
        username: '@zahra',
        body: 'It sure is nice navigating through this hospital website!',
        img: 'https://avatar.vercel.sh/james',
    },
    {
        name: 'Claire',
        username: '@claire',
        body: 'The website informed me well about my submission request',
        img: 'https://avatar.vercel.sh/james',
    },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
    img,
    name,
    username,
    body,
}: {
    img: string;
    name: string;
    username: string;
    body: string;
}) => {
    return (
        <figure
            className={cn(
                'relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4',
                // light styles
                'border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]',
                // dark styles
                'dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]'
            )}
        >
            <div className="flex flex-row items-center gap-2">
                <img className="rounded-full" width="32" height="32" alt="" src={img} />
                <div className="flex flex-col">
                    <figcaption className="text-sm font-medium dark:text-white">{name}</figcaption>
                    <p className="text-xs font-medium dark:text-white/40">{username}</p>
                </div>
            </div>
            <blockquote className="mt-2 text-sm">{body}</blockquote>
        </figure>
    );
};

export function MarqueeDemo() {
    return (
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
            <Marquee pauseOnHover className="[--duration:20s]">
                {firstRow.map((review) => (
                    <ReviewCard key={review.username} {...review} />
                ))}
            </Marquee>
            <Marquee reverse pauseOnHover className="[--duration:20s]">
                {secondRow.map((review) => (
                    <ReviewCard key={review.username} {...review} />
                ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
        </div>
    );
}
