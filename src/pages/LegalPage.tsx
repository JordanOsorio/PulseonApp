import type { ReactNode } from "react";
import LegalLayout from "../components/LegalLayout";

type Props = {
  titulo: string;
  tituloPagina: string;
  version?: string;
  publicadoEl?: string | null;
  aviso?: string;
  children: ReactNode;
};

export default function LegalPage({
  titulo,
  tituloPagina,
  version,
  publicadoEl,
  aviso,
  children,
}: Props) {
  return (
    <LegalLayout tituloPagina={tituloPagina}>
      <article>
        <h1 className="legal-title">{titulo}</h1>
        {version ? <p className="legal-meta">Versión {version}</p> : null}
        {publicadoEl ? <p className="legal-meta">Publicado el {publicadoEl}</p> : null}
        {aviso ? (
          <p role="note" className="legal-note">
            {aviso}
          </p>
        ) : null}
        <div className="legal-body">{children}</div>
      </article>
    </LegalLayout>
  );
}
