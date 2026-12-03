export interface Mesa {
  id: number;
  numero: number;
  responsavel: string | null;
  status: string;
}

export default async function listarMesas() {
  const token = localStorage.getItem("token");

  const resposta = await fetch(`${import.meta.env.VITE_API_URL}/mesas`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const dados = await resposta.json();

  if (resposta.status === 401) {
    throw new ErroSessao();
  }

  if (!resposta.ok) {
    throw new Error(dados.errors?.[0]?.message ?? "Erro inesperado");
  }

  return dados.mesas;
}

export class ErroSessao extends Error {
  constructor() {
    super("Sessão expirada...");
  }
}
