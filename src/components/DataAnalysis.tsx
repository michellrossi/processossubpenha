import { Processo, Postura, Status } from "../types";
import { BarChart3, PieChart } from "lucide-react";

interface DataAnalysisProps {
  processos: Processo[];
}

export const DataAnalysis = ({ processos }: DataAnalysisProps) => {
  const total = processos.length;

  // Group by Postura
  const posturaCounts = processos.reduce((acc, p) => {
    acc[p.postura] = (acc[p.postura] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Group by Status
  const statusCounts = processos.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedPosturas = Object.entries(posturaCounts).sort((a, b) => b[1] - a[1]);
  const sortedStatuses = Object.entries(statusCounts).sort((a, b) => b[1] - a[1]);

  return (
    <div className="p-6 mx-6 mt-6 mb-12">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Análise de Dados</h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Postura Chart */}
        <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-gray-700 font-semibold">
            <BarChart3 className="w-5 h-5" />
            Processos por Postura
          </div>
          <div className="space-y-4">
            {sortedPosturas.length === 0 ? (
              <p className="text-sm text-gray-500 italic text-center py-8">Sem dados para exibir.</p>
            ) : (
              sortedPosturas.map(([postura, count]) => (
                <div key={postura} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-600">{postura}</span>
                      <span className="text-xs font-bold text-gray-900">{count}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-500" 
                        style={{ width: `${(count / total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center">
            <span className="text-sm text-gray-500">Total por Postura</span>
            <span className="text-lg font-bold text-gray-900">{total}</span>
          </div>
        </div>

        {/* Status Chart */}
        <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-gray-700 font-semibold">
            <PieChart className="w-5 h-5" />
            Processos por Status
          </div>
          <div className="space-y-4">
            {sortedStatuses.length === 0 ? (
              <p className="text-sm text-gray-500 italic text-center py-8">Sem dados para exibir.</p>
            ) : (
              sortedStatuses.map(([status, count]) => (
                <div key={status} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-600">{status}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-gray-400">{((count / total) * 100).toFixed(1)}%</span>
                        <span className="text-xs font-bold text-gray-900">{count}</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-cyan-500 rounded-full transition-all duration-500" 
                        style={{ width: `${(count / total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center">
            <span className="text-sm text-gray-500">Total de Processos</span>
            <span className="text-lg font-bold text-gray-900">{total}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
