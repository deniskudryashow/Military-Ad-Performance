
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  ScatterChart, Scatter, ZAxis, LabelList
} from 'recharts';
import { CreativeData } from '../types';

interface CreativesViewProps {
  data: CreativeData[];
}

const CreativesView: React.FC<CreativesViewProps> = ({ data }) => {
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'];
  
  // Clean and filter data for charts
  const chartData = data
    .filter(d => d.Creative && d.Impressions > 0)
    .sort((a, b) => b.Impressions - a.Impressions)
    .slice(0, 15);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-4 text-slate-800">Volume by Creative (Impressions)</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} hide />
                <YAxis dataKey="Creative" type="category" stroke="#94a3b8" fontSize={10} width={100} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="Impressions" radius={[0, 4, 4, 0]} fill="#6366f1">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                  <LabelList dataKey="Impressions" position="right" style={{ fontSize: '10px', fill: '#64748b' }} formatter={(val: number) => val.toLocaleString()} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-4 text-slate-800">Engagement Effectiveness (CTR)</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="category" dataKey="Creative" name="Creative" stroke="#94a3b8" fontSize={10} />
                <YAxis type="number" dataKey="CTR" name="CTR" unit="%" stroke="#94a3b8" fontSize={10} />
                <ZAxis type="number" dataKey="Impressions" range={[100, 1000]} name="Impressions" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Creatives" data={chartData} fill="#8b5cf6" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800">Creative Performance Audit</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-4">Creative Asset</th>
                <th className="px-6 py-4 text-right">Impressions</th>
                <th className="px-6 py-4 text-right">CTR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{row.Creative}</td>
                  <td className="px-6 py-4 text-right text-slate-600">{row.Impressions?.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right font-semibold text-indigo-600">
                    {typeof row.CTR === 'number' ? row.CTR.toFixed(3) : row.CTR}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CreativesView;
