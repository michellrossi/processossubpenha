import { Search, Filter } from "lucide-react";
import { Status, Postura } from "../types";

interface FiltersProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  posturaFilter: string;
  setPosturaFilter: (val: string) => void;
}

export const Filters = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  posturaFilter,
  setPosturaFilter,
}: FiltersProps) => {
  return (
    <div className="p-6 mx-6 bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className="flex items-center gap-2 mb-4 text-gray-700 font-semibold">
        <Filter className="w-5 h-5" />
        Filtros e Busca
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="relative">
          <label className="block mb-1 text-xs font-medium text-gray-500">Busca Global</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar em todos os campos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block mb-1 text-xs font-medium text-gray-500">Filtrar por Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os Status</option>
            {Object.values(Status).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block mb-1 text-xs font-medium text-gray-500">Filtrar por Postura</label>
          <select
            value={posturaFilter}
            onChange={(e) => setPosturaFilter(e.target.value)}
            className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todas as Posturas</option>
            {Object.values(Postura).map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
