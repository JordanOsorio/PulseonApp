import { Link } from "react-router-dom";
import Layout from "../components/Layout";

export default function Dashboard() {
  const cards = [
    {
      title: "Alimentos",
      description: "Base nutricional y carga Excel",
      link: "/alimentos",
      chip: "Nutrición",
    },
    {
      title: "Recetas",
      description: "Comidas por momento del día",
      link: "/recetas",
      chip: "Comidas",
    },
    {
      title: "Entrenamientos",
      description: "Ejercicios y carga masiva",
      link: "/entrenamientos",
      chip: "Deporte",
    },
    {
      title: "Categorías",
      description: "Clasificación de ejercicios",
      link: "/categorias",
      chip: "Orden",
    },
    {
      title: "Programas",
      description: "Planes de entrenamiento",
      link: "/programas",
      chip: "Planes",
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <section>
          <h1 className="panel-header">Dashboard</h1>
          <p className="panel-sub max-w-xl">
            Administra nutrición, recetas y entrenamientos desde un solo lugar.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.title}
              to={card.link}
              className="panel-card p-5 transition hover:border-brand"
            >
              <span className="badge-moment mb-3 inline-flex">{card.chip}</span>
              <h3 className="text-xl font-semibold text-ink">{card.title}</h3>
              <p className="mt-1 text-sm text-muted">{card.description}</p>
              <span className="mt-4 inline-flex text-sm font-semibold text-ink">
                Abrir
              </span>
            </Link>
          ))}
        </section>
      </div>
    </Layout>
  );
}
