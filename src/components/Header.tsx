import { Plus, ClipboardList, LogOut } from "lucide-react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

interface HeaderProps {
  onNewProcesso: () => void;
  user: any;
}

export const Header = ({ onNewProcesso, user }: HeaderProps) => {
  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <header className="flex items-center justify-between p-6 bg-white border-b border-gray-200">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-600 rounded-lg">
          <ClipboardList className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Controle de Processos Administrativos</h1>
          <p className="text-sm text-gray-500">Sistema de gestão e acompanhamento de processos</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-3 pr-4 border-r border-gray-200">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{user.displayName}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
            {user.photoURL && (
              <img src={user.photoURL} alt="User" className="w-10 h-10 rounded-full border border-gray-200" />
            )}
            <button
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors"
              title="Sair"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
        <button
          onClick={onNewProcesso}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          Novo Processo
        </button>
      </div>
    </header>
  );
};
