import { useEffect } from "react";

export function usePageTitle(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} | Pulse-On`;
    return () => {
      document.title = "Pulse-On";
    };
  }, [titulo]);
}
