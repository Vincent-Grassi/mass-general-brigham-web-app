import * as React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { InterpreterRow } from "@/components/ServiceRequestTable.tsx";

export default function PriorityPieChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = React.useState<
        { name: string; value: number; color: string }[]
    >([]);

    // color labeling
    const PRIORITY_COLORS: Record<string, string> = {
        Low:       "#22c55e",
        Medium:    "#fbbf24",
        High:      "#f97316",
        Emergency: "#ef4444",
    };

    // counts and maps to chartData with color
    React.useEffect(() => {
        const counts = data.reduce<Record<string, number>>((acc, req) => {
            acc[req.priority] = (acc[req.priority] || 0) + 1;
            return acc;
        }, {});

        const priorities = ["Low", "Medium", "High", "Emergency"];
        const newData = priorities.map((name) => ({
            name,
            value: counts[name] || 0,
            color: PRIORITY_COLORS[name] || "#ccc",
        }));

        setChartData(newData);
    }, [data]);

    return (
        <div>
            <h2>Priority Breakdown</h2>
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
                        {chartData.map((entry, i) => (
                            <Cell key={i} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

