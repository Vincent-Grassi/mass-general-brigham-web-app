import * as React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";

export default function RequestTypePieChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = React.useState<{ name: string, value: number }[]>([]);

    // counts the processed data based off of req type
    React.useEffect(() => {
        const requestTypeCounts = data.reduce((acc: { [key: string]: number }, request: InterpreterRow) => {
            // You can adjust this logic based on how the requestType is structured
            const requestType = request.languageInterpreter ? "Language Interpreter" :
                request.security ? "Security" :
                    request.sanitation ? "Sanitation" :
                        request.maintenance ? "Maintenance" : "Unknown";
            acc[requestType] = (acc[requestType] || 0) + 1;
            return acc;
        }, {});

        const chartData = [
            { name: "Language Interpreter", value: requestTypeCounts["Language Interpreter"] || 0 },
            { name: "Security", value: requestTypeCounts["Security"] || 0 },
            { name: "Sanitation", value: requestTypeCounts["Sanitation"] || 0 },
            { name: "Maintenance", value: requestTypeCounts["Maintenance"] || 0 },
            { name: "Unknown", value: requestTypeCounts["Unknown"] || 0 }
        ];

        setChartData(chartData);
    }, [data]);

    // color labeling
    const COLORS = ["#FFBB28", "#FF8042", "#00C49F", "#0088FE", "#AAAAAA"];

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
