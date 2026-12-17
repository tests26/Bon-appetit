export default function Feedback({ status, error, onRetry }) {
  if (status === "loading") return <div className="feedback" role="status" aria-live="polite"><span className="spinner" aria-hidden="true" />Cargando recetas…</div>;
  if (status === "error") return <div className="feedback error" role="alert"><strong>No se pudo cargar el contenido.</strong><span>{error}</span><button className="btn" onClick={onRetry}>Volver a intentar</button></div>;
  return null;
}