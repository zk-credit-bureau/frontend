"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { setAccessToken } from "@/lib/api/client";
import * as authApi from "@/lib/api/auth";

interface AuthState {
  authenticated: boolean;
  loading: boolean;
  error: string | null;
}

interface AuthContextValue extends AuthState {
  login: (stellarAddress: string, signChallenge: (challenge: string) => Promise<string>) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = "zkCreditBureau_tokens";

function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    authenticated: false,
    loading: true,
    error: null,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(TOKEN_KEY);
      if (saved) {
        const { accessToken, refreshToken, expiresAt } = JSON.parse(saved);
        if (Date.now() < expiresAt) {
          setAccessToken(accessToken);
          setState({ authenticated: true, loading: false, error: null });
          scheduleRefresh(refreshToken, expiresAt);
          return;
        }
        handleRefresh(refreshToken);
        return;
      }
    } catch {
      // localStorage unavailable
    }
    setState((prev) => ({ ...prev, loading: false }));
  }, []);

  async function handleRefresh(refreshTokenStr: string) {
    try {
      const tokens = await authApi.refreshToken(refreshTokenStr);
      persistTokens(tokens);
      setState({ authenticated: true, loading: false, error: null });
    } catch {
      clearTokens();
      setState({ authenticated: false, loading: false, error: null });
    }
  }

  function persistTokens(tokens: { accessToken: string; refreshToken: string; expiresIn: number }) {
    const expiresAt = Date.now() + tokens.expiresIn * 1000;
    setAccessToken(tokens.accessToken);
    try {
      localStorage.setItem(
        TOKEN_KEY,
        JSON.stringify({
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          expiresAt,
        }),
      );
    } catch {
      // localStorage unavailable
    }
    scheduleRefresh(tokens.refreshToken, expiresAt);
  }

  function scheduleRefresh(refreshTokenStr: string, expiresAt: number) {
    const refreshIn = expiresAt - Date.now() - 60_000;
    if (refreshIn > 0) {
      setTimeout(() => handleRefresh(refreshTokenStr), refreshIn);
    }
  }

  function clearTokens() {
    setAccessToken(null);
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      // localStorage unavailable
    }
  }

  const login = useCallback(
    async (
      stellarAddress: string,
      signChallenge: (challenge: string) => Promise<string>,
    ) => {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      try {
        const { challenge } = await authApi.requestChallenge(stellarAddress);
        const signedChallenge = await signChallenge(challenge);
        const tokens = await authApi.verifySignature(
          stellarAddress,
          challenge,
          signedChallenge,
        );
        persistTokens(tokens);
        setState({ authenticated: true, loading: false, error: null });
      } catch (err) {
        setState({
          authenticated: false,
          loading: false,
          error: err instanceof Error ? err.message : "Authentication failed",
        });
      }
    },
    [],
  );

  const logout = useCallback(() => {
    clearTokens();
    setState({ authenticated: false, loading: false, error: null });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider, type AuthContextValue };
