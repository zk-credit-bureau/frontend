export type CreditTier =
  | "prime"
  | "near-prime"
  | "subprime"
  | "deep-subprime"
  | "unscored";

export type ProofStatus =
  | "pending"
  | "generating"
  | "verified"
  | "failed"
  | "expired";

export type DisputeStatus = "open" | "investigating" | "resolved" | "rejected";

export type TransactionType =
  | "deposit"
  | "withdraw"
  | "borrow"
  | "repay"
  | "attestation"
  | "dispute"
  | "proof_submission";

export interface User {
  id: string;
  stellarAddress: string;
  createdAt: string;
  updatedAt: string;
  notificationPreferences: NotificationPreferences;
}

export interface NotificationPreferences {
  proofExpiry: boolean;
  tierChange: boolean;
  loanHealth: boolean;
  disputeUpdates: boolean;
  email: string | null;
}

export interface CreditAttestation {
  id: string;
  subject: string;
  tier: CreditTier;
  scoreCommitment: string;
  issuedAt: string;
  expiresAt: string;
  proofHash: string;
  nonce: number;
  transactionHash: string;
}

export interface CreditReport {
  id: string;
  userId: string;
  tier: CreditTier;
  scoreCommitment: string;
  factors: ScoreFactor[];
  dataSources: DataSource[];
  attestation: CreditAttestation | null;
  proofStatus: ProofStatus;
  createdAt: string;
}

export interface ScoreFactor {
  name: string;
  weight: number;
  value: number;
  maxValue: number;
  impact: "positive" | "negative" | "neutral";
  description: string;
}

export interface DataSource {
  id: string;
  name: string;
  type: string;
  weight: number;
  lastSync: string;
  status: "active" | "stale" | "error";
}

export interface LendingPool {
  id: string;
  name: string;
  asset: string;
  totalDeposited: string;
  totalBorrowed: string;
  supplyApy: number;
  borrowApy: number;
  utilizationRate: number;
  baseLtvBps: number;
  liquidationThresholdBps: number;
  tierBoosts: Record<CreditTier, number>;
}

export interface UserPosition {
  poolId: string;
  deposited: string;
  borrowed: string;
  healthFactor: number;
  effectiveLtv: number;
  maxLtv: number;
  tierBoost: number;
}

export interface Dispute {
  id: string;
  challengerAddress: string;
  subjectAddress: string;
  reason: string;
  status: DisputeStatus;
  filedAt: string;
  resolvedAt: string | null;
  outcomeValid: boolean | null;
  events: DisputeEvent[];
}

export interface DisputeEvent {
  id: string;
  type: "filed" | "investigating" | "evidence_submitted" | "resolved" | "rejected";
  description: string;
  timestamp: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: string;
  asset: string;
  status: "pending" | "confirmed" | "failed";
  transactionHash: string | null;
  createdAt: string;
  metadata: Record<string, string>;
}

export interface Notification {
  id: string;
  type: "proof_expiry" | "tier_change" | "health_warning" | "dispute_update" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl: string | null;
}

export interface ScoreHistoryPoint {
  date: string;
  tier: CreditTier;
  commitment: string;
}
