import * as React from 'react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

export function LocationAccordion() {
    return (
        <>
            <h1 className="text-3xl font-semibold mb-8">Info About Our Hospital Locations</h1>
            <div className="w-full mx-auto max-w-[1350px] bg-white border-5 border-primary mb-10">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="Chestnut Hill">
                        <AccordionTrigger className="hover:bg-secondary rounded-none px-3 text-base">
                            Chestnut Hill
                        </AccordionTrigger>
                        <AccordionContent className="pl-3 text-base">
                            <div className="flex flex-row items-center justify-between gap-4">
                                <div className="flex-1">
                                    <span className="font-bold">Address:</span>
                                    <br />
                                    850 Boylston St <br />
                                    Chestnut Hill, MA 02467 <br />
                                    <br />
                                    <span className="font-bold">Phone Number:</span> <br />
                                    (800) 294-9999 <br />
                                    <br />
                                    <span className="font-bold mb-5">Hours of Operation:</span>{' '}
                                    <br />
                                    Monday-Friday 8AM-5:30PM <br />
                                    Saturday-Sunday Closed <br />
                                    <br />
                                    <a
                                        href="/chestnut-hill"
                                        className="text-primary hover:underline"
                                    >
                                        Learn More About Their Departments &gt;
                                    </a>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="Patriot Place">
                        <AccordionTrigger className="hover:bg-secondary rounded-none px-3 text-base">
                            Patriot Place
                        </AccordionTrigger>
                        <AccordionContent className="pl-3 text-base">
                            <span className="font-bold">Address:</span>
                            <br />
                            20 & 22 Patriot Place <br />
                            Foxborough, MA 02035 <br />
                            <br />
                            <span className="font-bold">Phone Number:</span> <br />
                            (508) 718-4000 <br />
                            <br />
                            <span className="font-bold mb-5">Hours of Operation:</span> <br />
                            Monday-Friday 8AM-5:00PM <br />
                            Saturday-Sunday Closed <br />
                            <br />
                            <a href="/patriot" className="text-primary text-base hover:underline">
                                Learn More About Their Departments &gt;
                            </a>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="Faulkner">
                        <AccordionTrigger className="hover:bg-secondary rounded-none px-3 text-base">
                            Faulkner
                        </AccordionTrigger>
                        <AccordionContent className="pl-3 text-base">
                            <span className="font-bold">Address:</span>
                            <br />
                            1153 Centre St <br />
                            Jamaica Plain, MA 02130 <br />
                            <br />
                            <span className="font-bold">Phone Number:</span> <br />
                            (617) 983-7000 <br />
                            <br />
                            <span className="font-bold mb-5">Hours of Operation:</span> <br />
                            Monday-Friday 8AM-5:00PM <br />
                            Saturday-Sunday Closed <br />
                            <br />
                            <a href="/faulkner" className="text-primary hover:underline">
                                Learn More About Their Departments &gt;
                            </a>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="Main Campus">
                        <AccordionTrigger className="hover:bg-secondary rounded-none px-3 text-base">
                            Main Campus
                        </AccordionTrigger>
                        <AccordionContent className="pl-3 text-base">
                            <span className="font-bold">Address:</span>
                            <br />
                            55 Fruit St <br />
                            Boston, MA 02114 <br />
                            <br />
                            <span className="font-bold">Phone Number:</span> <br />
                            (617) 726-2000 <br />
                            <br />
                            <span className="font-bold mb-5">Hours of Operation:</span> <br />
                            Monday-Friday 8AM-5:30PM <br />
                            Saturday-Sunday Closed <br />
                            <br />
                            <a href="/main-campus" className="text-primary hover:underline">
                                Learn More About Their Departments &gt;
                            </a>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </>
    );
}
