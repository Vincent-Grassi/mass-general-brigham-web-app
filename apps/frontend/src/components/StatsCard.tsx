import { cn } from '@/lib/utils';
import { StatsBarChart, StatsPieChart } from '@/components/StatsCharts.tsx';

type StatsCardProps = {
    statsTitle: string;
    statsType: 'pie' | 'bar';
    statsData: { name: string; value: number }[];
    statsCategory: 'status' | 'requestType' | 'priority';
};

export function StatsCard({
    className,
    statsTitle,
    statsType,
    statsData,
    statsCategory,
    ...props
}: React.ComponentProps<'div'> & StatsCardProps) {
    return (
        <div
            className={cn('bg-white rounded-lg shadow-md p-4 min-w-[350px]', className)}
            {...props}
        >
            <h2 className="text-xl font-semibold mt-2 mb-4 text-center">{statsTitle}</h2>
            <div
                className="w-full flex-grow"
                style={{ aspectRatio: statsType === 'pie' ? '1 / 1' : '2 / 1' }}
            >
                {statsType === 'pie' ? (
                    <StatsPieChart
                        chartData={statsData}
                        chartTitle={statsTitle}
                        chartCategory={statsCategory}
                    />
                ) : (
                    <StatsBarChart
                        chartData={statsData}
                        chartTitle={statsTitle}
                        chartCategory={statsCategory}
                    />
                )}
            </div>
        </div>
    );
}
