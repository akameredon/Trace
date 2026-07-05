import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { SensorDataPoint } from '../types';

interface Props {
  data: SensorDataPoint[];
}

export function TelemetryChart({ data }: Props) {
  const formatTime = (timestamp: number) => format(timestamp, 'HH:mm');

  return (
    <div className="bg-royal-900/50 border border-royal-800 rounded-xl p-5 backdrop-blur-sm h-72">
      <div className="mb-4">
        <h3 className="font-medium text-gray-200 text-sm">Battery Telemetry</h3>
        <p className="text-xs text-gray-500 mt-0.5">Last 24 hours drain rate</p>
      </div>
      
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBattery" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C5A059" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#121f3f" vertical={false} />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatTime} 
              stroke="#4b5563" 
              fontSize={10}
              tickLine={false}
              axisLine={false}
              minTickGap={30}
            />
            <YAxis 
              stroke="#4b5563" 
              fontSize={10}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0a1329', 
                border: '1px solid #1b2e59',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              itemStyle={{ color: '#C5A059' }}
              labelFormatter={(label) => format(label, 'MMM d, HH:mm')}
            />
            <Area 
              type="monotone" 
              dataKey="batteryLevel" 
              stroke="#C5A059" 
              fillOpacity={1} 
              fill="url(#colorBattery)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
