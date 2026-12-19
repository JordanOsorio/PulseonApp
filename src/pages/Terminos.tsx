import terminos from "../legal/terminos.md?raw";
import LegalDocumentView from "./LegalDocumentView";

export default function Terminos() {
  return (
    <LegalDocumentView
      tipo="TERMINOS"
      titulo="Términos y condiciones"
      tituloPagina="Términos y condiciones | Pulse-On"
      respaldo={terminos}
    />
  );
}
