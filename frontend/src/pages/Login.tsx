import { useState, type SubmitEvent } from "react";
import { login } from "../services/auth";
import { Link, useLocation, useNavigate } from "react-router";

export default function Login() {
  const titulo = "Restaurante";
  const texto = "Entre com a sua conta";
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const aviso = location.state?.aviso;

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setError("");
    setCarregando(true);

    try {
      const token = await login(email, senha);
      localStorage.setItem("token", token);
      navigate("/mesas");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Erro inesperado");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div>
      {aviso && <p role="status">{aviso}</p>}
      <h1>{titulo}</h1>
      <p>{texto}</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <label htmlFor="senha">Senha</label>{" "}
        {/* // htmlFor é um atributo do React para relacionar um label com um campo de
      formulário. */}
        <input
          id="senha"
          type="password"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          required
        />
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>
      <Link to="/cadastro">Novo Usuário</Link>{" "}
      {/*O link ele vira uma tag "a" do HTML*/}
    </div>
  );
}
