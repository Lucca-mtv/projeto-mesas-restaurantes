import type { ReactNode } from "react";
import { Navigate } from "react-router";

export default function RotaProtegida({ children }: { children: ReactNode }) {
  const verificaSeExisteToken = localStorage.getItem("token");

  if (!verificaSeExisteToken) {
    return <Navigate to="/" replace />;
  }

  return children;
}
