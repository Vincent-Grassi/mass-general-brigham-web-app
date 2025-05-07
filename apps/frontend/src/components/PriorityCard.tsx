import PriorityPieChart from '@/components/PriorityPieChart.tsx';
import PriorityBarChart from '@/components/PriorityBarChart.tsx';

type PriorityCardProps = {
    chartType: 'pie' | 'bar';
    priorityData: { name: string; value: number }[];
};

export function PriorityCard({ chartType, priorityData }: PriorityCardProps) {
    return (
        <div className="bg-white rounded-lg shadow-md p-4">
            <h2 className="text-xl font-semibold mb-4 text-center">Priority Breakdown</h2>
            <div
                className="w-full"
                style={{ aspectRatio: chartType === 'pie' ? '1 / 1' : '2 / 1' }}
            >
                {chartType === 'pie' ? (
                    <PriorityPieChart data={priorityData} />
                ) : (
                    <PriorityBarChart data={priorityData} />
                )}
            </div>
        </div>
    );
}
