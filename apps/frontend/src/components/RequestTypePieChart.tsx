import * as React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";

export default function RequestTypePieChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = React.useState<{ name: string, value: number }[]>([]);

    // counts the processed data based off of req type

    // color labeling
    const PRIORITY_COLORS: Record<string, string> = {
        Low: "#22c56e",
        Medium:  "#fbbf24",
        High:    "#f97316",
        Emergency: "#ef4444",
    };

    React.useEffect(() => {
        const statusCounts = data.reduce((acc: Record<string, number>, req) => {
            acc[req.status] = (acc[req.status] || 0) + 1;
            return acc;
        }, {});

        const statuses = ["Unassigned", "Assigned", "Working", "Done"];
        const newData = statuses.map((name) => ({
            name,
            value: statusCounts[name] || 0,
            color: PRIORITY_COLORS[name] || "#ccc",
        }));

        setChartData(newData);
    }, [data]);

    return (
        <div>
            <h2>Request Type Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        label
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[index % PRIORITY_COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
