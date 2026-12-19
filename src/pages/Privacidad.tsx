import privacidad from "../legal/privacidad.md?raw";
import LegalDocumentView from "./LegalDocumentView";

export default function Privacidad() {
  return (
    <LegalDocumentView
      tipo="PRIVACIDAD"
      titulo="Política de privacidad"
      tituloPagina="Política de privacidad | Pulse-On"
      respaldo={privacidad}
    />
  );
}
