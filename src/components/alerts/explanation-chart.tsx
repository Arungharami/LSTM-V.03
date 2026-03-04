'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface ExplanationChartProps {
  explanations: { [featureName:string]: number };
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Feature
            </span>
            <span className="font-bold text-muted-foreground">{label}</span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Contribution
            </span>
            <span className="font-bold text-foreground">
              {payload[0].value.toFixed(4)}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export function ExplanationChart({ explanations }: ExplanationChartProps) {
  const data = Object.entries(explanations)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))
    .slice(0, 10)
    .reverse();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Prediction Explanation</CardTitle>
        <CardDescription>
          Top features contributing to the fraud score.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data} layout="vertical">
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={120}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted) / 0.3)' }}
              content={<CustomTooltip />}
            />
            <Legend />
            <Bar
              dataKey="value"
              name="Contribution to Fraud Score"
              radius={[4, 4, 4, 4]}
              fill="hsl(var(--primary))"
              background={{ fill: 'hsl(var(--card))' }}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
