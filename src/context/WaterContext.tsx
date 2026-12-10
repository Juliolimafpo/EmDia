import { createContext, useContext, useState, ReactNode } from "react";

export type Registro = { id: number; ml: number; hora: string };

type WaterContextType = {
  registros: Registro[];
  consumido: number;
  meta: number;
  ultimoVolume: number;
  registrar: (ml: number) => void;
  selecionarVolume: (ml: number) => void;
};

const META = 2000;

const inicial: Registro[] = [
  { id: 4, ml: 500, hora: "12:00" },
  { id: 3, ml: 200, hora: "11:00" },
  { id: 2, ml: 300, hora: "09:00" },
  { id: 1, ml: 200, hora: "07:00" },
];

const WaterContext = createContext<WaterContextType | undefined>(undefined);

export function WaterProvider({ children }: { children: ReactNode }) {
  const [registros, setRegistros] = useState<Registro[]>(inicial);
  const [ultimoVolume, setUltimoVolume] = useState(200);

  const consumido = registros.reduce((soma, r) => soma + r.ml, 0);

  function selecionarVolume(ml: number) {
    setUltimoVolume(ml);
  }

  function registrar(ml: number) {
    const hora = new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setRegistros((prev) => [{ id: Date.now(), ml, hora }, ...prev]);
  }

  return (
    <WaterContext.Provider
      value={{
        registros,
        consumido,
        meta: META,
        ultimoVolume,
        registrar,
        selecionarVolume,
      }}
    >
      {children}
    </WaterContext.Provider>
  );
}

export function useWater() {
  const ctx = useContext(WaterContext);

  if (!ctx) {
    throw new Error("useWater precisa estar dentro de um WaterProvider");
  }

  return ctx;
}
