import { useEffect, useState } from "react";
import listarMesas, { ErroSessao, type Mesa } from "../services/mesas";
import { useNavigate } from "react-router";
import { logout, me, type Usuario } from "../services/auth";

export default function Mesas() {
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const carregar = async () => {
      try {
        const userLogado = await me();
        setUsuario(userLogado);
        const lista = await listarMesas();
        setMesas(lista);
      } catch (error) {
        if (error instanceof ErroSessao) {
          localStorage.removeItem("token");
          navigate("/", {
            state: { aviso: "Sessão expirada. Faça login novamente" },
          });
        } else {
          setErro(error instanceof Error ? error.message : "Erro inesperado");
        }
      } finally {
        setCarregando(false);
      }
    };
    carregar();
  }, [navigate]);

  async function handleLogout() {
    try {
      await logout();
    } finally {
      localStorage.removeItem("token");
      navigate("/");
    }
  }

  return (
    <div>
      {usuario && <p>Olá: {usuario?.nome.toUpperCase()}</p>}
      <h1>Mesas</h1>
      <button onClick={handleLogout}>Sair</button>
      {carregando && <p>Carregando Mesas...</p>}
      {!carregando && !erro && mesas.length === 0 && (
        <p>Nenhuma mesa cadastrada</p>
      )}
      {erro && <p role="alert">{erro}</p>}
      {mesas.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Mesa</th>
              <th>Responsável</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mesas.map((mesa) => (
              <tr key={mesa.id}>
                <td>{mesa.numero}</td>
                <td>{mesa.responsavel ?? "---------------"}</td>
                <td>{mesa.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
