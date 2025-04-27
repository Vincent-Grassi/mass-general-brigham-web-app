import * as React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";


export default function RequestTypeBarChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = React.useState<{ name: string, value: number }[]>([]);

    // counts the processed data based off of req type
    React.useEffect(() => {
        const requestTypeCounts = data.reduce((acc: { [key: string]: number }, request: InterpreterRow) => {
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
        ];

        setChartData(chartData);
    }, [data]);

    return (
        <div>
            <h2>Request Type Breakdown</h2>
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

