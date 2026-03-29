"use client"

import { useMemo } from "react"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts"

export type ProjectionDataPoint = {
  age: number;
  projected: number;
}

interface ProjectionChartProps {
  data: ProjectionDataPoint[];
  targetCorpus: number;
}

export default function ProjectionChart({ data, targetCorpus }: ProjectionChartProps) {
  // Check if target is met within the dataset
  const targetMet = useMemo(() => {
    return data.some(d => d.projected >= targetCorpus);
  }, [data, targetCorpus]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis 
          dataKey="age" 
          stroke="#888888" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false}
          tickFormatter={(value) => `Age ${value}`}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip 
          contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px' }}
          itemStyle={{ color: 'var(--text-primary)' }}
          labelStyle={{ color: 'var(--text-muted)' }}
          formatter={(value: number) => [`$${value.toLocaleString()}`, "Projected"]}
          labelFormatter={(label) => `Age ${label}`}
        />
        <ReferenceLine 
          y={targetCorpus} 
          label={{ position: 'top', value: 'FIRE Target', fill: 'var(--text-muted)' }} 
          stroke="var(--destructive)" 
          strokeDasharray="3 3" 
        />
        <Area
          type="monotone"
          dataKey="projected"
          stroke="var(--primary)"
          fillOpacity={1}
          fill="url(#colorProjected)"
          strokeWidth={3}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
