import * as React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";


export default function StatusBarChart({ data }: { data: InterpreterRow[] }) {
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

    return (
        <div>
            <h2>Status Breakdown</h2>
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
