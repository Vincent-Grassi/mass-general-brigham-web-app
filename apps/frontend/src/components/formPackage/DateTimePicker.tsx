"use client";

import { CalendarIcon } from "@radix-ui/react-icons";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {useEffect, useState} from "react";

interface DateTimePickerProps {
    value: Date;
    onChange?: (requestTime: Date) => void;
}

export function DateTimePicker({ value, onChange }: DateTimePickerProps) {
    const [requestTime, setRequestTime] = useState<Date>();

    useEffect(() => {
        if (value) setRequestTime(value);
    }, [value]);

    function updateRequestTime(value: Date) {
        setRequestTime(value);
        onChange?.(value);
    }

    function handleDateSelect(date: Date | undefined) {
        if (!date) return;
        const value = date as Date;
        const newDate = new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate(),
            value.getHours(),
            value.getMinutes(),
        );
        updateRequestTime(newDate);
    }


    function handleTimeChange(type: "hour" | "minute" | "ampm", value: string) {
        if (!requestTime) return
        const d = new Date(requestTime)
        if (type === "hour") {
            const hour = parseInt(value, 10);
            d.setHours(d.getHours() >= 12 ? hour + 12 : hour);
        } else if (type === "minute") {
            d.setMinutes(parseInt(value, 10));
        } else if (type === "ampm") {
            const hours = d.getHours();
            if (value === "AM" && hours >= 12) {
                d.setHours(hours - 12);
            } else if (value === "PM" && hours < 12) {
                d.setHours(hours + 12);
            }
        }
        updateRequestTime(d);
    }

    return (
        <>
            <Popover>
                <PopoverTrigger asChild>
                        <Button variant={"outline"} className={cn("w-full pl-3 text-left font-normal")}>
                            {requestTime ? (
                                format(requestTime, "MM/dd/yyyy hh:mm aa")
                            ) : (
                                                <span>MM/DD/YYYY hh:mm aa</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                    <div className="sm:flex">
                        <Calendar
                            mode="single"
                            selected={requestTime}
                            onSelect={handleDateSelect}
                            initialFocus
                        />
                        <div className="flex flex-col sm:flex-row sm:h-[300px] divide-y sm:divide-y-0 sm:divide-x">
                            <ScrollArea className="w-64 sm:w-auto">
                                <div className="flex sm:flex-col p-2">
                                    {Array.from({ length: 12 }, (_, i) => i + 1)
                                        .reverse()
                                        .map((hour) => (
                                            <Button
                                                key={hour}
                                                size="icon"
                                                variant={
                                                    requestTime &&
                                                    requestTime.getHours() % 12 === hour % 12
                                                        ? "default"
                                                        : "ghost"
                                                }
                                                className="sm:w-full shrink-0 aspect-square"
                                                onClick={() =>
                                                    handleTimeChange("hour", hour.toString())
                                                }
                                            >
                                                {hour}
                                            </Button>
                                        ))}
                                </div>
                                    <ScrollBar orientation="horizontal" className="sm:hidden"/>
                                        </ScrollArea>
                                            <ScrollArea className="w-64 sm:w-auto">
                                                <div className="flex sm:flex-col p-2">
                                                    {Array.from({ length: 12 }, (_, i) => i * 5).map(
                                                        (minute) => (
                                                            <Button
                                                                key={minute}
                                                                size="icon"
                                                                variant={
                                                                    requestTime &&
                                                                    requestTime.getMinutes() === minute
                                                                        ? "default"
                                                                        : "ghost"
                                                                }
                                                                className="sm:w-full shrink-0 aspect-square"
                                                                onClick={() =>
                                                                    handleTimeChange("minute", minute.toString())
                                                                }
                                                            >
                                                                {minute.toString().padStart(2, "0")}
                                                            </Button>
                                                        )
                                                    )}
                                                </div>
                                                <ScrollBar orientation="horizontal" className="sm:hidden"/>
                                            </ScrollArea>

                                            <ScrollArea className="">
                                                <div className="flex sm:flex-col p-2">
                                                    {["AM", "PM"].map((ampm) => (
                                                        <Button
                                                            key={ampm}
                                                            size="icon"
                                                            variant={
                                                                requestTime &&
                                                                ((ampm === "AM" &&
                                                                        requestTime.getHours() < 12) ||
                                                                    (ampm === "PM" &&
                                                                        requestTime.getHours() >= 12))
                                                                    ? "default"
                                                                    : "ghost"
                                                            }
                                                            className="sm:w-full shrink-0 aspect-square"
                                                            onClick={() => handleTimeChange("ampm", ampm)}
                                                        >
                                                            {ampm}
                                                        </Button>
                                                    ))}
                                                </div>
                                            </ScrollArea>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
            </>
    );
}