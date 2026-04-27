import { useState, useEffect } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setLoading(false);
      return;
    }

    // TODO 1: Create an AbortController instance
    const controller = new AbortController();

    // TODO 2: Reset states at the start of every new fetch
    setLoading(true);
    setData(null);
    setError(null);

    // TODO 3: Fetch the data
    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") {
          return;
        }
        setError(err.message);
        setLoading(false);
      });

    // TODO 4: Return a cleanup function that aborts the controller
    return () => controller.abort();
  }, [url]); // re-run whenever the URL changes

  return { data, loading, error };
}