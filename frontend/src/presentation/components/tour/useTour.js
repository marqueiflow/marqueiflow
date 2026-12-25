// Liga o tour de uma aba: abre só na primeira vez que a pessoa entra nela.
// nome: "clientes", "resumo", "whatsapp" ou "ajustes". ?tour=<nome> mostra de novo (Ajuda › Rever).
//   const { aberto, fechar } = useTour("clientes");
import { useCallback, useState } from "react";
import { useSearchParams } from "react-router";
import { jaViuOTour, marcarTourVisto } from "@/infrastructure/tourVisto";

export function useTour(nome) {
  const [params] = useSearchParams();
  const [aberto, setAberto] = useState(() => params.get("tour") === nome || !jaViuOTour(nome));
  const fechar = useCallback(() => {
    marcarTourVisto(nome);
    setAberto(false);
  }, [nome]);
  return { aberto, fechar };
}
