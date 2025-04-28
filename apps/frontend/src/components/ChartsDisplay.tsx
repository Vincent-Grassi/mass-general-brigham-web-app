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
        <div className="w-full flex flex-col rounded-md bg-white p-4 border-4 border-primary">
            <div className="w-full max-w-6xl mt-4">
                {/* tabs for the three types of stats we want to display */}
                <h1 className="flex justify-center text-2xl font-bold text-[#122140] mb-6">Service Requests Stats</h1>
                <Tabs defaultValue="status"
                      className="w-full">
                    <TabsList className="flex justify-items-start">
                        <TabsTrigger className="border-2 border-secondary hover:bg-secondary hover:text-primary"
                                     value="status">Status Stats</TabsTrigger>
                        <TabsTrigger className="border-2 border-secondary hover:bg-secondary hover:text-primary"
                                     value="requestType">Request Type Stats</TabsTrigger>
                        <TabsTrigger className="border-2 border-secondary hover:bg-secondary hover:text-primary"
                                     value="priority">Priority Stats</TabsTrigger>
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
