import type { ReactNode } from "react";
import { Navigate } from "react-router";

export default function RotaPublica({ children }: { children: ReactNode }) {
  const userLogado = localStorage.getItem("token");

  if (userLogado) {
    return <Navigate to="/mesas" replace />;
  }

  return children;
}
