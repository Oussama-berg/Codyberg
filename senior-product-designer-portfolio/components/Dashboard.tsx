
import React, { useState } from 'react';
import { KPI_DATA } from '../constants';
import type { KpiData } from '../types';
import { useTheme } from '../context/ThemeContext';

declare global {
  interface Window {
    Recharts: any;
  }
}

type FilterType = 'engagement' | 'a11y' | 'nps';

const Dashboard: React.FC = () => {
  const { themeClasses, chartColors, isHighContrast } = useTheme();
  const [filter, setFilter] = useState<'b2b' | 'b2c'>('b2c');
  const [activeChart, setActiveChart] = useState<FilterType>('engagement');
  
  const [recharts, setRecharts] = useState<any>(null);

  React.useEffect(() => {
    if (window.Recharts) {
      setRecharts(window.Recharts);
    }
  }, []);

  if (!recharts) {
    return (
      <section id="dashboard" className={`py-24 ${themeClasses.bg}`}>
        <div className="container mx-auto px-4 text-center">
           <p className={themeClasses.textSubtle}>Loading Dashboard...</p>
        </div>
      </section>
    )
  }

  const { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = recharts;

  const chartData = KPI_DATA.map(d => ({
      name: d.name,
      engagement: d[filter],
      a11y: d.a11yScore,
      nps: d.npsDelta
  }))
  
  const tooltipStyle = isHighContrast
    ? { backgroundColor: '#1f2937', border: '1px solid #374151', color: '#f3f4f6' }
    : { backgroundColor: '#ffffff', border: '1px solid #e5e7eb', color: '#111827' };

  const FilterButton: React.FC<{ type: 'b2b' | 'b2c', label: string }> = ({ type, label }) => (
    <button
      onClick={() => setFilter(type)}
      className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${filter === type ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-slate-700 hover:bg-indigo-50'}`}
    >
      {label}
    </button>
  );

  const ChartButton: React.FC<{type: FilterType, label: string}> = ({type, label}) => (
       <button
      onClick={() => setActiveChart(type)}
      className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${activeChart === type ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-slate-700 hover:bg-indigo-50'}`}
    >
      {label}
    </button>
  )

  const renderChart = () => {
      switch(activeChart) {
          case 'engagement':
            return (
                <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke={'#9ca3af'} tickLine={false} axisLine={false} />
                    <YAxis stroke={'#9ca3af'} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{fill: 'rgba(148, 163, 184, 0.1)'}}/>
                    <Bar dataKey="engagement" fill={chartColors.engagement} name="User Engagement" />
                </BarChart>
            )
          case 'a11y':
             return (
                <LineChart data={chartData}>
                    <XAxis dataKey="name" stroke={'#9ca3af'} tickLine={false} axisLine={false} />
                    <YAxis stroke={'#9ca3af'} domain={[80, 100]} tickLine={false} axisLine={false}/>
                    <Tooltip contentStyle={tooltipStyle} cursor={{fill: 'rgba(148, 163, 184, 0.1)'}}/>
                    <Line type="monotone" dataKey="a11y" stroke={chartColors.a11y} name="Accessibility Score" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
             )
          case 'nps':
             return (
                <LineChart data={chartData}>
                    <XAxis dataKey="name" stroke={'#9ca3af'} tickLine={false} axisLine={false} />
                    <YAxis stroke={'#9ca3af'} tickLine={false} axisLine={false}/>
                    <Tooltip contentStyle={tooltipStyle} cursor={{fill: 'rgba(148, 163, 184, 0.1)'}}/>
                    <Line type="monotone" dataKey="nps" stroke={chartColors.nps} name="NPS Delta" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }}/>
                </LineChart>
             )
      }
  }

  return (
    <section id="dashboard" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">Live KPI Dashboard</h2>
        <p className="text-center text-lg max-w-2xl mx-auto mb-12 text-slate-600">
          Simulating real data from live products. This shows I don't just design—I measure, learn, and iterate.
        </p>

        <div className="rounded-2xl p-6 md:p-8 border border-slate-200 bg-slate-50">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div className="flex items-center gap-2 p-1 rounded-lg bg-slate-200">
                    <FilterButton type="b2c" label="B2C" />
                    <FilterButton type="b2b" label="B2B" />
                </div>
                 <div className="flex items-center gap-2 p-1 rounded-lg bg-slate-200">
                    <ChartButton type="engagement" label="Engagement"/>
                    <ChartButton type="a11y" label="A11y Score"/>
                    <ChartButton type="nps" label="NPS Delta"/>
                </div>
            </div>
          <div className="w-full h-96">
            <ResponsiveContainer width="100%" height="100%">
              {renderChart()}
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
