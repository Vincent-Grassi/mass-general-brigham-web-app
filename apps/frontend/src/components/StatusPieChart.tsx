import * as React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";

export default function StatusPieChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = React.useState<{ name: string; value: number; color: string }[]>([]);

    // counts the processed data based off of status
    React.useEffect(() => {
        const statusCounts = data.reduce((acc: Record<string, number>, req) => {
            acc[req.status] = (acc[req.status] || 0) + 1;
            return acc;
        }, {});

        const statuses = ["Unassigned", "Assigned", "Working", "Done"];
        const newData = statuses.map((name) => ({
            name,
            value: statusCounts[name] || 0,
            color: STATUS_COLORS[name] || "#0000",
        }));

        setChartData(newData);
    }, [data]);

    // color labeling
    const STATUS_COLORS: Record<string, string> = {
        Unassigned: "#93c5fd",
        Assigned:   "#60a5fa",
        Working:    "#2563eb",
        Done:       "#1e3a8a",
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
            color: STATUS_COLORS[name] || "#ccc",
        }));

        setChartData(newData);
    }, [data]);

    return (
        <div>
            <h2>Status Breakdown</h2>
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
