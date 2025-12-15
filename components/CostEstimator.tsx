import React from 'react';
import { TripData } from '../types';
import { Wallet, Users, Fuel, ShoppingCart, Tent, Ticket } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface CostEstimatorProps {
  data: TripData;
  travelers: number;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const CostEstimator: React.FC<CostEstimatorProps> = ({ data, travelers }) => {
  
  const chartData = data.costBreakdown.map(item => ({
      name: item.category,
      value: Math.round(item.amount)
  }));

  const getIcon = (category: string) => {
      const cat = category.toLowerCase();
      if (cat.includes('combust') || cat.includes('transporte') || cat.includes('carro')) return <Fuel className="w-5 h-5 text-blue-500" />;
      if (cat.includes('aliment') || cat.includes('comida') || cat.includes('mercado')) return <ShoppingCart className="w-5 h-5 text-orange-500" />;
      if (cat.includes('hospe') || cat.includes('camping')) return <Tent className="w-5 h-5 text-green-500" />;
      if (cat.includes('ingresso') || cat.includes('festa')) return <Ticket className="w-5 h-5 text-purple-500" />;
      return <Wallet className="w-5 h-5 text-slate-500" />;
  };

  const formatCurrency = (val: number) => `R$ ${Math.round(val).toLocaleString('pt-BR')}`;

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Total Card - Modified to only show Per Person */}
      <div className="lg:col-span-3 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg flex flex-col items-center justify-center text-center">
        <div className="bg-white/10 p-4 rounded-full mb-4 backdrop-blur-sm">
           <Users className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-lg font-medium text-blue-100 uppercase tracking-widest mb-2">Custo Estimado por Pessoa</h2>
        <span className="text-6xl font-extrabold block tracking-tight">{formatCurrency(data.perPersonCost)}</span>
        <p className="mt-4 text-blue-200 text-sm">Baseado em um grupo de {travelers} pessoas (2 Carros)</p>
      </div>

      {/* Breakdown List */}
      <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <Wallet className="w-5 h-5 mr-2" />
            Detalhamento de Custos (Total do Grupo)
        </h3>
        <div className="space-y-4">
            {data.costBreakdown.map((cost, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                    <div className="flex items-start gap-3">
                        <div className="mt-1 p-2 bg-white rounded-full shadow-sm">
                            {getIcon(cost.category)}
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">{cost.category}</p>
                            <p className="text-xs text-slate-500 max-w-[200px] sm:max-w-md">{cost.details}</p>
                        </div>
                    </div>
                    <span className="font-bold text-slate-700 whitespace-nowrap">{formatCurrency(cost.amount)}</span>
                </div>
            ))}
             <div className="pt-4 border-t border-slate-100 flex justify-between items-center mt-2">
                <span className="text-slate-500 font-medium">Custo Total da Viagem (Grupo)</span>
                <span className="text-slate-900 font-bold text-lg">{formatCurrency(data.totalEstimatedCost)}</span>
            </div>
        </div>
      </div>

      {/* Chart */}
      <div className="lg:col-span-1 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 min-h-[300px] flex flex-col">
        <h3 className="text-lg font-bold text-slate-800 mb-2">Distribuição</h3>
        <div className="flex-1 w-full h-64">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
             </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CostEstimator;