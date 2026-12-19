import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import LegalMarkdown from "../components/LegalMarkdown";
import { fechaLegalLegible } from "../legal/fechaLegal";
import LegalPage from "./LegalPage";

type Documento = {
  tipo: string;
  version: string;
  hash: string;
  publicadoEn: string | null;
  vigenteDesde: string | null;
  contenido: string;
  vigente?: boolean;
};

type Props = {
  tipo: "TERMINOS" | "PRIVACIDAD";
  titulo: string;
  tituloPagina: string;
  respaldo: string;
};

export default function LegalDocumentView({
  tipo,
  titulo,
  tituloPagina,
  respaldo,
}: Props) {
  const [estado, setEstado] = useState<"carga" | "publicado" | "transicion" | "error" | "ausente">(
    "carga"
  );
  const [documento, setDocumento] = useState<Documento | null>(null);

  const cargar = useCallback(async () => {
    setEstado("carga");
    setDocumento(null);
    try {
      const { data } = await api.get<{
        activada?: boolean;
        disponible?: boolean;
        documentos?: Documento[];
      }>("/legal/documentos");
      const lista = Array.isArray(data.documentos) ? data.documentos : [];
      const actual = lista.find((item) => item.tipo === tipo && item.contenido);
      if (actual && actual.vigente !== false) {
        setDocumento(actual);
        setEstado("publicado");
        return;
      }
      // Si el régimen ya se activó, un borrador del sitio no puede ocupar el lugar
      // del documento vigente. La copia de revisión solo vale antes de esa activación.
      if (data.activada === true) {
        setEstado("ausente");
        return;
      }
      if (data.disponible === false || lista.length === 0) {
        setEstado("transicion");
        return;
      }
      setEstado("ausente");
    } catch {
      setEstado("error");
    }
  }, [tipo]);

  useEffect(() => {
    void cargar();
  }, [cargar]);

  if (estado === "carga") {
    return (
      <LegalPage titulo={titulo} tituloPagina={tituloPagina}>
        <p>Cargando el documento vigente.</p>
      </LegalPage>
    );
  }

  if (estado === "error") {
    return (
      <LegalPage titulo={titulo} tituloPagina={tituloPagina}>
        <p>No pudimos consultar el documento vigente. No se muestra un texto anterior como si fuera el actual.</p>
        <button type="button" className="legal-retry" onClick={() => void cargar()}>
          Reintentar
        </button>
      </LegalPage>
    );
  }

  if (estado === "publicado" && documento) {
    const publicadoEl = fechaLegalLegible(documento.publicadoEn ?? documento.vigenteDesde);
    return (
      <LegalPage
        titulo={titulo}
        tituloPagina={tituloPagina}
        version={documento.version}
        publicadoEl={publicadoEl}
      >
        <LegalMarkdown source={documento.contenido} />
      </LegalPage>
    );
  }

  if (estado === "transicion") {
    return (
      <LegalPage
        titulo={titulo}
        tituloPagina={tituloPagina}
        aviso="El servicio todavía no tiene una versión publicada en la base. Este texto es la copia de revisión del sitio y no se presenta como documento vigente de la base."
      >
        <LegalMarkdown source={respaldo} />
      </LegalPage>
    );
  }

  return (
    <LegalPage titulo={titulo} tituloPagina={tituloPagina}>
      <p>No hay un documento publicado de este tipo.</p>
      <button type="button" className="legal-retry" onClick={() => void cargar()}>
        Reintentar
      </button>
    </LegalPage>
  );
}
