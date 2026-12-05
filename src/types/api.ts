export interface ApiResponse<T> {
  data: T;
  success: boolean;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
  success: boolean;
  timestamp: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string>;
  statusCode: number;
}

export interface AuthChallenge {
  challenge: string;
  expiresAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface ProofRequest {
  id: string;
  status: "queued" | "generating" | "completed" | "failed";
  estimatedCompletion: string | null;
  resultHash: string | null;
  createdAt: string;
}
