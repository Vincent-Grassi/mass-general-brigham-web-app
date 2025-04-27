import * as React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";

export default function PriorityBarChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = React.useState<{ name: string, value: number }[]>([]);

    // counts the processed data based off of prioirty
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

    return (
        <div>
            <h2>Priority Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
