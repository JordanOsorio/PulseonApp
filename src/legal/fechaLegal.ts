const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export function fechaLegalLegible(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const fecha = new Date(raw);
  if (Number.isNaN(fecha.getTime())) return null;
  const partes = new Intl.DateTimeFormat("es-CL", {
    timeZone: "America/Santiago",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).formatToParts(fecha);
  const dia = partes.find((parte) => parte.type === "day")?.value;
  const mes = Number(partes.find((parte) => parte.type === "month")?.value);
  const anio = partes.find((parte) => parte.type === "year")?.value;
  if (!dia || !mes || !anio || !MESES[mes - 1]) return null;
  return `${dia} de ${MESES[mes - 1]} de ${anio}`;
}
