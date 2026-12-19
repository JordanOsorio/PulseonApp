import terminos from "../legal/terminos.md?raw";
import LegalMarkdown from "../components/LegalMarkdown";
import LegalPage from "./LegalPage";

export default function Terminos() {
  return (
    <LegalPage titulo="Términos y condiciones" borrador>
      <LegalMarkdown source={terminos} />
    </LegalPage>
  );
}
