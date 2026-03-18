export enum Postura {
  ATIVIDADE = "ATIVIDADE",
  OBRAS = "OBRAS",
  MPL = "MPL",
  POP = "POP",
  FALTA_AFLR = "Falta de AFLR",
  ACESSIBILIDADE = "Acessibilidade",
  LIMPEZA = "Limpeza",
  SABESP = "SABESP",
  AREA_PUBLICA = "Área Pública",
  INVASAO = "Invasão",
  AMBULANTE = "Ambulante",
  EQUIPAMENTO = "Equipamento",
  RECURSO_MULTA = "Recurso Multa",
  COMGAS = "COMGÁS",
  PUBLICIDADE = "Publicidade",
  COMANDO_NOTURNO = "Comando Noturno",
  MANEJO_ARBOREO = "Manejo Arbóreo",
}

export enum Status {
  ACAO_NECESSARIA = "Ação Necessária",
  DEMANDA_CONCLUIDA = "Demanda Concluída",
  AUTO_EMITIDO = "Auto Emitido",
  AR_ENTREGUE = "A.R. entregue",
  AR_DEVOLVIDO = "A.R. devolvido",
  DEMANDA_AGRUPADA = "Demanda Agrupada",
}

export interface Processo {
  id?: string;
  numeroDemanda: string;
  numeroSEI: string;
  postura: Postura;
  sql: string;
  dataVistoria: string;
  endereco: string;
  status: Status;
  observacoes: string;
  dataCriacao: number;
  dataAtualizacao: number;
}
