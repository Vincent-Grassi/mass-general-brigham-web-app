import * as React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";


export default function PriorityPieChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = React.useState<{ name: string, value: number }[]>([]);

    // counts the processed data based off of priority
    React.useEffect(() => {
        const priorityCounts = data.reduce((acc: { [key: string]: number }, request: InterpreterRow) => {
            acc[request.priority] = (acc[request.priority] || 0) + 1;
            return acc;
        }, {});

        const chartData = [
            { name: "Low", value: priorityCounts["Low"] || 0 },
            { name: "Medium", value: priorityCounts["Medium"] || 0 },
            { name: "High", value: priorityCounts["High"] || 0 },
            { name: "Emergency", value: priorityCounts["Emergency"] || 0 },
        ];

        setChartData(chartData);
    }, [data]);

    // color labeling
    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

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
