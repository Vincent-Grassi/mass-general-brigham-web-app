import ChartsDisplay from "@/components/ChartsDisplay.tsx";
import { InterpreterRow } from "@/components/ServiceRequestTable.tsx";
import {useState} from "react";

const StatisticsPage = () => {
    // example: pull it from context, props, or fetch it
    const [data, setData] = useState<InterpreterRow[]>([])

    return (
        <div>
            <ChartsDisplay data={rows} />
        </div>
    );
}

export default StatisticsPage;
