import RequestTypePieChart from '@/components/RequestTypePieChart.tsx';
import RequestTypeBarChart from '@/components/RequestTypeBarChart.tsx';

type RequestTypeCardProps = {
    chartType: 'pie' | 'bar';
    typeData: { name: string; value: number }[];
};

export function RequestTypeCard({ chartType, typeData }: RequestTypeCardProps) {
    return (
        <div className="bg-white rounded-lg shadow-md p-4">
            <h2 className="text-xl font-semibold mb-4 text-center">Request Type Breakdown</h2>
            <div
                className="w-full"
                style={{ aspectRatio: chartType === 'pie' ? '1 / 1' : '2 / 1' }}
            >
                {chartType === 'pie' ? (
                    <RequestTypePieChart data={typeData} />
                ) : (
                    <RequestTypeBarChart data={typeData} />
                )}
            </div>
        </div>
    );
}
