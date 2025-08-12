'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

type ChartDataItem = {
  name: string;
  [key: string]: string | number;
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value);
};

interface FinancialChartProps {
    chartData: ChartDataItem[];
    chartConfig: ChartConfig;
}

export function FinancialChart({ chartData, chartConfig }: FinancialChartProps) {
    return (
        <ResponsiveContainer>
            <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis tickFormatter={(value) => formatCurrency(value as number)} />
                <RechartsTooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    content={<ChartTooltipContent indicator="dot" formatter={(value, name, props) => {
                        return (
                            <div className="flex flex-col">
                                <span className="font-semibold">{props.payload.name}</span>
                                <span>{`${chartConfig[name as string]?.label || name}: ${formatCurrency(value as number)}`}</span>
                            </div>
                        );
                    }} />}
                />
                <Bar dataKey="amount" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    )
}
