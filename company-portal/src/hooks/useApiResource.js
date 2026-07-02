import { useCallback, useEffect, useState } from "react";

import { getApiErrorMessage } from "../services/api";

function useApiResource(fetcher, initialData = null) {
  const [data, setData] = useState(initialData);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await fetcher();
      setData(result);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    window.queueMicrotask(load);
  }, [load]);

  return {
    data,
    error,
    loading,
    reload: load,
  };
}

export default useApiResource;
