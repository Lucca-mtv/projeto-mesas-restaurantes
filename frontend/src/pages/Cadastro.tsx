import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { cadastro, ErroValidacao } from "../services/auth";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmacaoSenha, setConfirmacaoSenha] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setError("");
    setErros({});
    setCarregando(true);

    try {
      await cadastro(nome, email, senha, confirmacaoSenha);
      navigate("/", { state: { aviso: "Usuário criado! Faça login." } });
    } catch (error) {
      if (error instanceof ErroValidacao) {
        setErros(error.campos);
      } else {
        setError(error instanceof Error ? error.message : "Erro inesperado");
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div>
      <h1>Novo usuário</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="nome">Nome</label>
        <input
          id="nome"
          aria-invalid={!!erros.nome}
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          required
        />
        {erros.nome && <p>{erros.nome}</p>}
        <label htmlFor="email">E-mail</label>{" "}
        {/* // htmlFor é um atributo do React para relacionar um label com um campo de formulário. */}
        <input
          id="email"
          aria-invalid={!!erros.email}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        {erros.email && <p>{erros.email}</p>}
        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          aria-invalid={!!erros.senha}
          type="password"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          required
        />
        {erros.senha && <p>{erros.senha}</p>}
        <label htmlFor="confirmacaoSenha">Confirmação de Senha</label>
        <input
          id="confirmacaoSenha"
          aria-invalid={!!erros.confirmacaoSenha}
          type="password"
          value={confirmacaoSenha}
          onChange={(event) => setConfirmacaoSenha(event.target.value)}
          required
        />
        {erros.confirmacaoSenha && <p>{erros.confirmacaoSenha}</p>}
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={carregando}>
          {carregando ? "Cadastrando..." : "Cadastrar"}
        </button>
      </form>
      <Link to="/">Voltar para o login</Link>
    </div>
  );
}
