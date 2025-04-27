import * as React from "react";
import { TabsList, Tabs, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import StatusPieChart from './StatusPieChart';
import StatusBarChart from './StatusBarChart';
import RequestTypePieChart from './RequestTypePieChart';
import RequestTypeBarChart from './RequestTypeBarChart';
import PriorityPieChart from "@/components/PriorityPieChart.tsx";
import PriorityBarChart from "@/components/PriorityBarChart.tsx";
import { Switch } from "@/components/ui/switch.tsx";
import {InterpreterRow} from "@/components/ServiceRequestTable.tsx";
import {useState} from "react";


type ChartsDisplayProps = {
    // getting data from interpreter row (does not go through backend)
    data: InterpreterRow[];
};

export default function ChartsDisplay({ data }: ChartsDisplayProps) {
    const [chartType, setChartType] = React.useState("pie"); // defaulting to pie chart for now

    // switch for changing chart type
    const handleSwitchChange = (checked: boolean) => {
        setChartType(checked ? "bar" : "pie");
    };

    // filtering data so i can send it to the respective components
    const statusData = data.filter((item) => item.status);
    const requestTypeData = data.filter((item) => item.languageInterpreter || item.security || item.sanitation || item.maintenance);
    const priorityData = data.filter((item) => item.priority);

    return (
        <div className="w-full flex flex-col">
            <div className="w-full max-w-6xl mt-8">
                {/* tabs foir the three types of stats we want to display */}
                <Tabs defaultValue="status" className="w-[400px]">
                    <TabsList>
                        <TabsTrigger value="status">Status Stats</TabsTrigger>
                        <TabsTrigger value="requestType">Request Type Stats</TabsTrigger>
                        <TabsTrigger value="priority">Priority Stats</TabsTrigger>
                    </TabsList>

                    <div className="mt-4">
                        {/* switch for changing chart type to display */}
                        <div className="flex justify-end mb-4">
                            <div className="flex items-center gap-2">
                                <span>Pie Chart</span>
                                <Switch
                                    checked={chartType === "bar"}
                                    onCheckedChange={handleSwitchChange}
                                />
                                <span>Bar Chart</span>
                            </div>
                        </div>

                        <TabsContent value="status">
                            {chartType === "pie" ? (
                                <StatusPieChart data={statusData} />
                                ) : (
                                <StatusBarChart data={statusData} />
                            )}
                         </TabsContent>

                        <TabsContent value="requestType">
                            {chartType === "pie" ? (
                                <RequestTypePieChart data={requestTypeData} />
                            ) : (
                                <RequestTypeBarChart data={requestTypeData} />
                            )}
                        </TabsContent>

                        <TabsContent value="priority">
                            {chartType === "pie" ? (
                                <PriorityPieChart data={priorityData} />
                            ) : (
                                <PriorityBarChart data={priorityData} />
                            )}
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    );
}
