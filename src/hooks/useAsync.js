// Hook para manejar tareas asíncronas con estado de carga, éxito y error.

import { useCallback, useEffect, useState } from "react";

export function useAsync(task, dependencies = []) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  const reload = useCallback(() => {
    const controller = new AbortController();
    setStatus("loading");
    setError("");

    task(controller.signal)
      .then((result) => {
        setData(result);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message || "Ocurrió un error.");
          setStatus("error");
        }
      });

    return controller;
  }, dependencies);

  useEffect(() => {
    const controller = reload();
    return () => controller?.abort();
  }, [reload]);

  return { data, status, error, reload };
}