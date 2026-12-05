import { api } from "./client";
import type { ApiResponse, AuthChallenge, AuthTokens } from "@/types/api";

export async function requestChallenge(
  stellarAddress: string,
): Promise<AuthChallenge> {
  const res = await api.post<ApiResponse<AuthChallenge>>("/auth/challenge", {
    stellar_address: stellarAddress,
  });
  return res.data;
}

export async function verifySignature(
  stellarAddress: string,
  challenge: string,
  signedChallenge: string,
): Promise<AuthTokens> {
  const res = await api.post<ApiResponse<AuthTokens>>("/auth/verify", {
    stellar_address: stellarAddress,
    challenge,
    signed_challenge: signedChallenge,
  });
  return res.data;
}

export async function refreshToken(
  refreshToken: string,
): Promise<AuthTokens> {
  const res = await api.post<ApiResponse<AuthTokens>>("/auth/refresh", {
    refresh_token: refreshToken,
  });
  return res.data;
}
