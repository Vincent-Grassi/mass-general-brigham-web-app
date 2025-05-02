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

// prop being passed in charts display
export type ChartData = {
    name: string;
    value: number;
};

type StatsChartsProps = {
    chartTitle: string;
    chartData: ChartData[];
    chartCategory: 'status' | 'requestType' | 'priority';
};

//matching these to shadcn tailwind colors because those are not accessible here
const STATUS_COLORS: Record<string, string> = {
    Unassigned: '#93c5fd',
    Assigned: '#60a5fa',
    Working: '#2563eb',
    Done: '#1e3a8a',
};

// color scheme for now will change once other forms are added in
const REQUEST_TYPE_COLORS: Record<string, string> = {
    'Language Interpreter': '#f7a5b2', // Darker Pink
    Security: '#f29c7f', // Darker Peach
    Sanitation: '#e0db6d', // Darker Yellow
    Maintenance: '#92d1b4', // Darker Mint
    'Medical Equipment Delivery': '#7ab7e6', // Darker Light Blue
    'Patient Transport': '#b48cf3', // Darker Lavender
    'Audio Visual': '#e68ab9', // Darker Orchid
};

const PRIORITY_COLORS: Record<string, string> = {
    Low: '#22c55e',
    Medium: '#fbbf24',
    High: '#f97316',
    Emergency: '#ef4444',
};

export function StatsPieChart({ chartData, chartTitle, chartCategory }: StatsChartsProps) {
    const COLOR_MAPS = {
        status: STATUS_COLORS,
        requestType: REQUEST_TYPE_COLORS,
        priority: PRIORITY_COLORS,
    };
    const colors = COLOR_MAPS[chartCategory];
    return (
        <div>
            <h2>{chartTitle}</h2>
            <ResponsiveContainer width="100%" height={300}>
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
                            <Cell key={entry.name} fill={colors[entry.name] ?? '#ccc'} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

export function StatsBarChart({ chartData, chartTitle, chartCategory }: StatsChartsProps) {
    const COLOR_MAPS = {
        status: STATUS_COLORS,
        requestType: REQUEST_TYPE_COLORS,
        priority: PRIORITY_COLORS,
    };
    const colors = COLOR_MAPS[chartCategory];

    return (
        <div>
            <h2>{chartTitle}</h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="value">
                        {chartData.map((entry) => (
                            <Cell key={entry.name} fill={colors[entry.name] ?? '#ccc'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
