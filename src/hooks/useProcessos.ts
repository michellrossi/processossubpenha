import { useState, useEffect } from "react";
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  writeBatch
} from "firebase/firestore";
import { db, auth } from "../firebase";
import { Processo } from "../types";

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

const handleFirestoreError = (error: unknown, operationType: OperationType, path: string | null) => {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const useProcessos = () => {
  const [processos, setProcessos] = useState<Processo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.currentUser) {
      setLoading(false);
      return;
    }

    const path = "controle-de-processos";
    const q = query(collection(db, path), orderBy("dataCriacao", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Processo[];
      setProcessos(data);
      setLoading(false);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [auth.currentUser]);

  const addProcesso = async (processo: any) => {
    const path = "controle-de-processos";
    try {
      const now = Date.now();
      const cleaned = {
        numeroDemanda: String(processo.numeroDemanda || ""),
        numeroSEI: String(processo.numeroSEI || ""),
        postura: String(processo.postura || ""),
        sql: String(processo.sql || ""),
        dataVistoria: String(processo.dataVistoria || ""),
        endereco: String(processo.endereco || ""),
        status: String(processo.status || ""),
        observacoes: String(processo.observacoes || ""),
        dataCriacao: now,
        dataAtualizacao: now
      };
      await addDoc(collection(db, path), cleaned);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const bulkAddProcessos = async (processos: any[]) => {
    const path = "controle-de-processos";
    try {
      const now = Date.now();
      const CHUNK_SIZE = 500;
      
      for (let i = 0; i < processos.length; i += CHUNK_SIZE) {
        const chunk = processos.slice(i, i + CHUNK_SIZE);
        const batch = writeBatch(db);
        
        chunk.forEach((p) => {
          const docRef = doc(collection(db, path));
          // Clean data to match schema
          const cleaned = {
            numeroDemanda: String(p.numeroDemanda || ""),
            numeroSEI: String(p.numeroSEI || ""),
            postura: String(p.postura || ""),
            sql: String(p.sql || ""),
            dataVistoria: String(p.dataVistoria || ""),
            endereco: String(p.endereco || ""),
            status: String(p.status || ""),
            observacoes: String(p.observacoes || ""),
            dataCriacao: now,
            dataAtualizacao: now
          };
          batch.set(docRef, cleaned);
        });
        
        await batch.commit();
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const editProcesso = async (id: string, processo: Partial<Processo>) => {
    const path = `controle-de-processos/${id}`;
    try {
      const docRef = doc(db, "controle-de-processos", id);
      await updateDoc(docRef, {
        ...processo,
        dataAtualizacao: Date.now()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const removeProcesso = async (id: string) => {
    const path = `controle-de-processos/${id}`;
    try {
      const docRef = doc(db, "controle-de-processos", id);
      await deleteDoc(docRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  return { processos, loading, error, addProcesso, bulkAddProcessos, editProcesso, removeProcesso };
};
