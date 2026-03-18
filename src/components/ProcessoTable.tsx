import { Processo, Status } from "../types";
import { Eye, Edit, Trash2 } from "lucide-react";

interface ProcessoTableProps {
  processos: Processo[];
  onView: (p: Processo) => void;
  onEdit: (p: Processo) => void;
  onDelete: (id: string) => void;
}

const statusColors: Record<Status, string> = {
  [Status.ACAO_NECESSARIA]: "bg-amber-100 text-amber-700 border-amber-200",
  [Status.DEMANDA_CONCLUIDA]: "bg-green-100 text-green-700 border-green-200",
  [Status.AUTO_EMITIDO]: "bg-blue-100 text-blue-700 border-blue-200",
  [Status.AR_ENTREGUE]: "bg-cyan-100 text-cyan-700 border-cyan-200",
  [Status.AR_DEVOLVIDO]: "bg-red-100 text-red-700 border-red-200",
  [Status.DEMANDA_AGRUPADA]: "bg-purple-100 text-purple-700 border-purple-200",
};

export const ProcessoTable = ({ processos, onView, onEdit, onDelete }: ProcessoTableProps) => {
  return (
    <div className="p-6 mx-6 mt-6 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">Lista de Processos</h2>
        <span className="text-sm text-gray-500">{processos.length} processo(s)</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nº Demanda</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nº SEI</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Postura</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">SQL</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Data Vistoria</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Endereço</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {processos.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-gray-500 italic">Nenhum processo encontrado.</td>
              </tr>
            ) : (
              processos.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">{p.numeroDemanda}</td>
                  <td className="px-4 py-4 text-sm text-gray-600">{p.numeroSEI}</td>
                  <td className="px-4 py-4 text-sm text-gray-600">{p.postura}</td>
                  <td className="px-4 py-4 text-sm text-gray-600 font-mono">{p.sql}</td>
                  <td className="px-4 py-4 text-sm text-gray-600">{new Date(p.dataVistoria).toLocaleDateString("pt-BR")}</td>
                  <td className="px-4 py-4 text-sm">
                    <span className={`px-2 py-1 text-xs font-semibold border rounded-full ${statusColors[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600 truncate max-w-[200px]">{p.endereco}</td>
                  <td className="px-4 py-4 text-sm text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => onView(p)} className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Visualizar">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => onEdit(p)} className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors" title="Editar">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => p.id && onDelete(p.id)} className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors" title="Excluir">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
