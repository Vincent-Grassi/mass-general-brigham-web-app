'use client';
import React from 'react';
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from 'recharts';

// color generator with certain hsl
function generateColorFromString(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    const hueRangeStart = (hash % 6) * 60;
    const hue = hueRangeStart + (hash % 60);
    const saturation = 70;
    const lightness = 60;

    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

// matches badge
const STATUS_COLORS: Record<string, string> = {
    Unassigned: '#93c5fd',
    Assigned: '#60a5fa',
    Working: '#2563eb',
    Done: '#1e3a8a',
};

// placeholder from older iteration
const REQUEST_TYPE_COLORS: Record<string, string> = {
    'Language Interpreter': '#f7a5b2',
    Security: '#f29c7f',
    Sanitation: '#e0db6d',
    Maintenance: '#92d1b4',
    'Medical Equipment Delivery': '#7ab7e6',
    'Patient Transport': '#b48cf3',
    'Audio Visual': '#e68ab9',
};

//matches badge
const PRIORITY_COLORS: Record<string, string> = {
    Low: '#22c55e',
    Medium: '#fbbf24',
    High: '#f97316',
    Emergency: '#ef4444',
};

type ColorMaps = {
    status: Record<string, string>;
    requestType: Record<string, string>;
    priority: Record<string, string>;
};

type ChartData = { name: string; value: number };

type StatsChartsProps = {
    chartTitle: string;
    chartData: ChartData[];
    chartCategory: 'status' | 'requestType' | 'priority';
};

export function StatsPieChart({ chartData, chartCategory }: StatsChartsProps) {
    const COLOR_MAPS: ColorMaps = {
        status: STATUS_COLORS,
        requestType: REQUEST_TYPE_COLORS,
        priority: PRIORITY_COLORS,
    };

    // for stat and priority
    const colors = COLOR_MAPS[chartCategory];

    // dynamic color creating for req types
    const getFillColor = (name: string) => {
        if (chartCategory === 'requestType') {
            return generateColorFromString(name);
        }
        return colors[name] ?? '#ccc';
    };

    return (
        <div>
            <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                    <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                    >
                        {chartData.map((entry) => (
                            <Cell key={entry.name} fill={getFillColor(entry.name)} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

export function StatsBarChart({ chartData, chartCategory }: StatsChartsProps) {
    const COLOR_MAPS: ColorMaps = {
        status: STATUS_COLORS,
        requestType: REQUEST_TYPE_COLORS,
        priority: PRIORITY_COLORS,
    };

    const colors = COLOR_MAPS[chartCategory];

    // since there cant be no set amount of reqtypes, have to dynamically make colors it as we go
    const getFillColor = (name: string) => {
        if (chartCategory === 'requestType') {
            return generateColorFromString(name);
        }
        return colors[name] ?? '#ccc';
    };

    return (
        <div>
            <ResponsiveContainer width="100%" height={350}>
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="value">
                        {chartData.map((entry) => (
                            <Cell key={entry.name} fill={getFillColor(entry.name)} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
