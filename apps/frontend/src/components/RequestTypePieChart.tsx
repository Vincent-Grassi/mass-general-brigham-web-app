"use client";
import React, { useMemo } from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

// hsl method
function generateColorFromString(str: string): string {
    // something unique everytime
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    // segmenting colors so theyre pretty distinct every time a new one is generate, adjusted hsl values
    const hueRangeStart = (hash % 6) * 60;
    const hue = hueRangeStart + (hash % 60);
    const saturation = 70;
    const lightness = 60;


    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

// prop
export type ChartData = { name: string; value: number };

export default function RequestTypePieChart({ data }: { data: ChartData[] }) {

    // map to make sure every type gets it own color
    const colorMap = useMemo(() => {
        const map = new Map<string, string>();
        return (name: string) => {
            if (!map.has(name)) {
                map.set(name, generateColorFromString(name));
            }
            // assigns color to type
            return map.get(name)!;
        };
    }, []);

    return (
        <div>
            <h2>Request Type Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                    >
                        {data.map((entry) => (
                            <Cell
                                key={entry.name}
                                // pulls dynamic color
                                fill={colorMap(entry.name)}
                            />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
