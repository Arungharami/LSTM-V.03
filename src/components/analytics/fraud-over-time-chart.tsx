'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const chartData = [
  { date: 'Jan', fraud: 3, nonFraud: 150 },
  { date: 'Feb', fraud: 4, nonFraud: 180 },
  { date: 'Mar', fraud: 2, nonFraud: 220 },
  { date: 'Apr', fraud: 8, nonFraud: 250 },
  { date: 'May', fraud: 12, nonFraud: 210 },
  { date: 'Jun', fraud: 9, nonFraud: 300 },
];

export function FraudOverTimeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fraud vs. Non-Fraud Transactions</CardTitle>
        <CardDescription>
          Monthly transaction counts comparison.
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
               <defs>
                <linearGradient id="colorFraud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorNonFraud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                cursor={{ fill: 'hsl(var(--muted) / 0.3)' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Area
                type="monotone"
                dataKey="fraud"
                name="Fraud"
                stroke="hsl(var(--primary))"
                fill="url(#colorFraud)"
              />
              <Area
                type="monotone"
                dataKey="nonFraud"
                name="Non-Fraud"
                stroke="hsl(var(--accent))"
                fill="url(#colorNonFraud)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
