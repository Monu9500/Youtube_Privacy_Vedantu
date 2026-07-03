'use client';

import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

interface PrivacyScoreRingProps {
  value: number;
}

export function PrivacyScoreRing({ value }: PrivacyScoreRingProps) {
  const data = [
    { name: 'Score', value },
    { name: 'Remaining', value: 100 - value }
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            innerRadius={70}
            outerRadius={96}
            startAngle={210}
            endAngle={-30}
            dataKey="value"
            cornerRadius={20}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 0 ? '#E53935' : '#F4F5F7'} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
