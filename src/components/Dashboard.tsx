import { Processo, Status } from "../types";
import { FileText, CheckCircle, AlertCircle, TrendingUp } from "lucide-react";

interface DashboardProps {
  processos: Processo[];
}

export const Dashboard = ({ processos }: DashboardProps) => {
  const total = processos.length;
  const concluidas = processos.filter(p => p.status === Status.DEMANDA_CONCLUIDA).length;
  const acoesNecessarias = processos.filter(p => p.status === Status.ACAO_NECESSARIA).length;
  const autosEmitidos = processos.filter(p => p.status === Status.AUTO_EMITIDO).length;

  const stats = [
    { label: "Total de Processos", value: total, icon: FileText, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Demandas Concluídas", value: concluidas, icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
    { label: "Ações Necessárias", value: acoesNecessarias, icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Autos Emitidos", value: autosEmitidos, icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="flex items-center justify-between p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
          <div className={`p-3 rounded-lg ${stat.bg}`}>
            <stat.icon className={`w-6 h-6 ${stat.color}`} />
          </div>
        </div>
      ))}
    </div>
  );
};
