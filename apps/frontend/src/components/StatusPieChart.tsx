import * as React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";

export default function StatusPieChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = React.useState<{ name: string, value: number }[]>([]);

    // counts the processed data based off of status
    React.useEffect(() => {
        const statusCounts = data.reduce((acc: { [key: string]: number }, request: InterpreterRow) => {
            acc[request.status] = (acc[request.status] || 0) + 1;
            return acc;
        }, {});

        const chartData = [
            { name: "Unassigned", value: statusCounts["Unassigned"] || 0 },
            { name: "Assigned", value: statusCounts["Assigned"] || 0 },
            { name: "Working", value: statusCounts["Working"] || 0 },
            { name: "Done", value: statusCounts["Done"] || 0 },
        ];

        setChartData(chartData);
    }, [data]);

    // color labeling
    const COLORS = ["#FFBB28", "#FF8042", "#00C49F", "#0088FE"];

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
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
