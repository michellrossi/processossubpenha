import { useState, useMemo } from "react";
import { useProcessos } from "./hooks/useProcessos";
import { Header } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { Filters } from "./components/Filters";
import { ProcessoTable } from "./components/ProcessoTable";
import { ProcessoForm } from "./components/ProcessoForm";
import { DataAnalysis } from "./components/DataAnalysis";
import { Processo } from "./types";
import { Loader2, LogIn, ClipboardList } from "lucide-react";
import { FirebaseProvider, useFirebase } from "./components/FirebaseProvider";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./firebase";

function AppContent() {
  const { user, loading: authLoading } = useFirebase();
  const { processos, loading: dataLoading, error, addProcesso, bulkAddProcessos, editProcesso, removeProcesso } = useProcessos();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [posturaFilter, setPosturaFilter] = useState("");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("create");
  const [selectedProcesso, setSelectedProcesso] = useState<Processo | null>(null);

  const filteredProcessos = useMemo(() => {
    return processos.filter((p) => {
      const matchesSearch = 
        p.numeroDemanda.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.numeroSEI.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.endereco.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sql.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === "" || p.status === statusFilter;
      const matchesPostura = posturaFilter === "" || p.postura === posturaFilter;

      return matchesSearch && matchesStatus && matchesPostura;
    });
  }, [processos, searchTerm, statusFilter, posturaFilter]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error("Erro ao fazer login:", err);
    }
  };

  const handleNewProcesso = () => {
    setSelectedProcesso(null);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const handleView = (p: Processo) => {
    setSelectedProcesso(p);
    setModalMode("view");
    setIsModalOpen(true);
  };

  const handleEdit = (p: Processo) => {
    setSelectedProcesso(p);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Tem certeza que deseja excluir este processo?")) {
      try {
        await removeProcesso(id);
      } catch (err) {
        // Error handled by ErrorBoundary
      }
    }
  };

  const handleImport = async (data: any[]) => {
    if (data.length === 0) return;
    
    if (window.confirm(`Deseja importar ${data.length} processos?`)) {
      try {
        // Basic validation/mapping could be added here if CSV headers don't match exactly
        await bulkAddProcessos(data);
        alert("Importação concluída com sucesso!");
      } catch (err) {
        console.error("Erro na importação em massa:", err);
        alert("Erro ao importar dados. Verifique o formato do arquivo.");
      }
    }
  };

  const handleSubmit = async (data: any) => {
    if (modalMode === "create") {
      await addProcesso(data);
    } else if (modalMode === "edit" && selectedProcesso?.id) {
      await editProcesso(selectedProcesso.id, data);
    }
  };

  if (authLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-gray-600 font-medium">Iniciando aplicação...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 text-center max-w-md w-full">
          <div className="p-4 bg-blue-600 rounded-2xl inline-block mb-6 shadow-lg shadow-blue-200">
            <ClipboardList className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Controle de Processos</h1>
          <p className="text-gray-500 mb-8">Acesse o sistema para gerenciar e acompanhar os processos administrativos.</p>
          <button 
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            <LogIn className="w-5 h-5" />
            Entrar com Google
          </button>
        </div>
      </div>
    );
  }

  if (dataLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-gray-600 font-medium">Carregando processos...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Header 
        onNewProcesso={handleNewProcesso} 
        user={user} 
        processos={processos}
        onImport={handleImport}
      />
      
      <main className="max-w-[1600px] mx-auto pb-12">
        <Dashboard processos={processos} />
        
        <Filters 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          posturaFilter={posturaFilter}
          setPosturaFilter={setPosturaFilter}
        />

        <ProcessoTable 
          processos={filteredProcessos}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <DataAnalysis processos={processos} />
      </main>

      <ProcessoForm 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={selectedProcesso}
        mode={modalMode}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <AppContent />
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
