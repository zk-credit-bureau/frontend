export enum ContractCreditTier {
  Prime = 0,
  NearPrime = 1,
  Subprime = 2,
  DeepSubprime = 3,
  Unscored = 4,
}

export interface ContractAttestation {
  subject: string;
  tier: ContractCreditTier;
  score_commitment: Buffer;
  issued_at: bigint;
  expires_at: bigint;
  proof_hash: Buffer;
  nonce: bigint;
}

export interface ContractProofPayload {
  vk_hash: Buffer;
  public_inputs_hash: Buffer;
  proof_data: Buffer;
  timestamp: bigint;
}

export interface ContractLendingPoolConfig {
  pool_id: Buffer;
  base_ltv_bps: number;
  liquidation_threshold_bps: number;
  tier_boost_bps: ContractTierBoostMap;
}

export interface ContractTierBoostMap {
  prime: number;
  near_prime: number;
  subprime: number;
  deep_subprime: number;
  unscored: number;
}

export interface ContractDispute {
  id: bigint;
  challenger: string;
  subject: string;
  reason: string;
  filed_at: bigint;
  resolved: boolean;
  outcome_valid: boolean;
}

export type ContractMethod =
  | "initialize"
  | "admin"
  | "submit_proof"
  | "get_attestation"
  | "revoke_attestation"
  | "register_pool"
  | "get_effective_ltv"
  | "file_dispute"
  | "resolve_dispute"
  | "set_trusted_verifier"
  | "pause"
  | "unpause";
