import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Processo, Postura, Status } from "../types";
import { maskSEI, maskSQL } from "../utils/masks";

interface ProcessoFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  initialData?: Processo | null;
  mode: "create" | "edit" | "view";
}

export const ProcessoForm = ({ isOpen, onClose, onSubmit, initialData, mode }: ProcessoFormProps) => {
  const [formData, setFormData] = useState({
    numeroDemanda: "",
    numeroSEI: "",
    postura: "" as Postura,
    sql: "",
    dataVistoria: "",
    endereco: "",
    status: Status.ACAO_NECESSARIA,
    observacoes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        numeroDemanda: initialData.numeroDemanda,
        numeroSEI: initialData.numeroSEI,
        postura: initialData.postura,
        sql: initialData.sql,
        dataVistoria: initialData.dataVistoria,
        endereco: initialData.endereco,
        status: initialData.status,
        observacoes: initialData.observacoes,
      });
    } else {
      setFormData({
        numeroDemanda: "",
        numeroSEI: "",
        postura: "" as Postura,
        sql: "",
        dataVistoria: "",
        endereco: "",
        status: Status.ACAO_NECESSARIA,
        observacoes: "",
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.numeroDemanda) newErrors.numeroDemanda = "Campo obrigatório";
    if (!formData.numeroSEI) newErrors.numeroSEI = "Campo obrigatório";
    if (!formData.postura) newErrors.postura = "Campo obrigatório";
    if (!formData.sql) newErrors.sql = "Campo obrigatório";
    if (!formData.dataVistoria) newErrors.dataVistoria = "Campo obrigatório";
    if (!formData.endereco) newErrors.endereco = "Campo obrigatório";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "view") return;
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      alert("Erro ao salvar processo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let finalValue = value;

    if (name === "numeroSEI") finalValue = maskSEI(value);
    if (name === "sql") finalValue = maskSQL(value);

    setFormData(prev => ({ ...prev, [name]: finalValue }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const isView = mode === "view";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {isView ? "Visualizar Processo" : mode === "edit" ? "Editar Processo" : "Novo Processo"}
          </h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[80vh]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Nº Demanda *</label>
              <input
                type="text"
                name="numeroDemanda"
                value={formData.numeroDemanda}
                onChange={handleChange}
                disabled={isView}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.numeroDemanda ? 'border-red-500' : 'border-gray-200'}`}
              />
              {errors.numeroDemanda && <p className="mt-1 text-xs text-red-500">{errors.numeroDemanda}</p>}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Nº SEI * (apenas números)</label>
              <input
                type="text"
                name="numeroSEI"
                placeholder="0000.0000/0000000-0"
                value={formData.numeroSEI}
                onChange={handleChange}
                disabled={isView}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.numeroSEI ? 'border-red-500' : 'border-gray-200'}`}
              />
              <p className="mt-1 text-[10px] text-gray-400">Formato automático: xxxx.xxxx/xxxxxxx-x</p>
              {errors.numeroSEI && <p className="mt-1 text-xs text-red-500">{errors.numeroSEI}</p>}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Postura *</label>
              <select
                name="postura"
                value={formData.postura}
                onChange={handleChange}
                disabled={isView}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.postura ? 'border-red-500' : 'border-gray-200'}`}
              >
                <option value="">Selecione...</option>
                {Object.values(Postura).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              {errors.postura && <p className="mt-1 text-xs text-red-500">{errors.postura}</p>}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">SQL * (apenas números)</label>
              <input
                type="text"
                name="sql"
                placeholder="000.000.0000-0"
                value={formData.sql}
                onChange={handleChange}
                disabled={isView}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.sql ? 'border-red-500' : 'border-gray-200'}`}
              />
              <p className="mt-1 text-[10px] text-gray-400">Formato automático: xxx.xxx.xxxx-x</p>
              {errors.sql && <p className="mt-1 text-xs text-red-500">{errors.sql}</p>}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Data da Vistoria *</label>
              <input
                type="date"
                name="dataVistoria"
                value={formData.dataVistoria}
                onChange={handleChange}
                disabled={isView}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.dataVistoria ? 'border-red-500' : 'border-gray-200'}`}
              />
              {errors.dataVistoria && <p className="mt-1 text-xs text-red-500">{errors.dataVistoria}</p>}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={isView}
                className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.values(Status).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block mb-1 text-sm font-medium text-gray-700">Endereço *</label>
              <input
                type="text"
                name="endereco"
                value={formData.endereco}
                onChange={handleChange}
                disabled={isView}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.endereco ? 'border-red-500' : 'border-gray-200'}`}
              />
              {errors.endereco && <p className="mt-1 text-xs text-red-500">{errors.endereco}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="block mb-1 text-sm font-medium text-gray-700">Observações</label>
              <textarea
                name="observacoes"
                rows={3}
                value={formData.observacoes}
                onChange={handleChange}
                disabled={isView}
                className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {isView ? "Fechar" : "Cancelar"}
            </button>
            {!isView && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Salvando..." : mode === "edit" ? "Salvar Alterações" : "Cadastrar"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
