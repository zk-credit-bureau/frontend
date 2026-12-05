"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiReturn<T> extends UseApiState<T> {
  refresh: () => void;
  mutate: (data: T) => void;
}

function useApi<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = [],
): UseApiReturn<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });
  const mountedRef = useRef(true);

  const fetchData = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetcher();
      if (mountedRef.current) {
        setState({ data, loading: false, error: null });
      }
    } catch (err) {
      if (mountedRef.current) {
        setState({
          data: null,
          loading: false,
          error: err instanceof Error ? err.message : "Request failed",
        });
      }
    }
  }, deps);

  useEffect(() => {
    mountedRef.current = true;
    fetchData();
    return () => {
      mountedRef.current = false;
    };
  }, [fetchData]);

  const mutate = useCallback((data: T) => {
    setState({ data, loading: false, error: null });
  }, []);

  return {
    ...state,
    refresh: fetchData,
    mutate,
  };
}

function useLazyApi<T, A extends unknown[]>(
  fetcher: (...args: A) => Promise<T>,
): {
  execute: (...args: A) => Promise<T>;
  data: T | null;
  loading: boolean;
  error: string | null;
} {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: A) => {
      setState({ data: null, loading: true, error: null });
      try {
        const data = await fetcher(...args);
        setState({ data, loading: false, error: null });
        return data;
      } catch (err) {
        const error = err instanceof Error ? err.message : "Request failed";
        setState({ data: null, loading: false, error });
        throw err;
      }
    },
    [fetcher],
  );

  return { execute, ...state };
}

export { useApi, useLazyApi, type UseApiReturn };
