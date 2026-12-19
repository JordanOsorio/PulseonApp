import privacidad from "../legal/privacidad.md?raw";
import LegalMarkdown from "../components/LegalMarkdown";
import LegalPage from "./LegalPage";

export default function Privacidad() {
  return (
    <LegalPage titulo="Política de privacidad" borrador>
      <LegalMarkdown source={privacidad} />
    </LegalPage>
  );
}
