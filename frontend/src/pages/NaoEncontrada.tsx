import { Link } from "react-router";

export default function NaoEncontrada() {
  return (
    <>
      <h1>Página não encontrada</h1>
      <Link to="/">Login</Link>
    </>
  );
}
