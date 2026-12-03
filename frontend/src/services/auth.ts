import { ErroSessao } from "./mesas";

export interface Usuario {
  id: number;
  nome: string;
}

export async function login(email: string, senha: string) {
  const resposta = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.errors?.[0]?.message ?? "Erro inesperado");
  }

  return dados.token;
}

export async function cadastro(
  nome: string,
  email: string,
  senha: string,
  confirmacaoSenha: string,
) {
  const resposta = await fetch(`${import.meta.env.VITE_API_URL}/cadastro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha, confirmacaoSenha }),
  });

  const dados = await resposta.json();

  if (resposta.status === 422) {
    const porCampo: Record<string, string> = {}; //é o tipo do TypeScript para "objeto em que as chaves e os valores são textos".
    for (const item of dados.errors) {
      porCampo[item.field] = item.message;
    }
    throw new ErroValidacao(porCampo);
  }

  if (!resposta.ok) {
    throw new Error(dados.errors?.[0]?.message ?? "Erro inesperado");
  }
}

export class ErroValidacao extends Error {
  campos: Record<string, string>;

  constructor(campos: Record<string, string>) {
    super("Verifique os campos destacados");
    this.campos = campos;
  }
}

export async function logout() {
  const token = localStorage.getItem("token");

  await fetch(`${import.meta.env.VITE_API_URL}/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function me(): Promise<Usuario> {
  const token = localStorage.getItem("token");

  const resposta = await fetch(`${import.meta.env.VITE_API_URL}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const dados = await resposta.json();

  if (resposta.status === 401) {
    throw new ErroSessao();
  }

  if (!resposta.ok) {
    throw new Error(dados.errors?.[0]?.message ?? "Erro inesperado");
  }

  return dados.data;
}
