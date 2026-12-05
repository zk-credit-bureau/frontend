import { isConnected, getAddress, signTransaction, getNetworkDetails } from "@stellar/freighter-api";
import { rpc, TransactionBuilder, Networks, xdr, Address, nativeToScVal, Contract } from "@stellar/stellar-sdk";
import { SOROBAN_RPC_URL, CREDIT_VERIFIER_CONTRACT_ID, STELLAR_NETWORK_PASSPHRASE } from "./constants";

export async function connectWallet(): Promise<{ address: string }> {
  const connected = await isConnected();
  if (!connected) {
    throw new Error(
      "Freighter wallet not detected. Please install Freighter and try again.",
    );
  }
  const { address } = await getAddress();
  return { address };
}

export async function detectNetwork(): Promise<string> {
  const details = await getNetworkDetails();
  return details.network;
}

export function getServer(): rpc.Server {
  return new rpc.Server(SOROBAN_RPC_URL);
}

export async function getBalance(address: string): Promise<string> {
  const server = getServer();
  const account = await server.getAccount(address);
  const nativeBalance = account.balances.find(
    (b: { asset_type: string }) => b.asset_type === "native",
  );
  return (nativeBalance as { balance: string })?.balance ?? "0";
}

export async function buildContractCall(
  method: string,
  args: xdr.ScVal[],
  sourceAddress: string,
): Promise<string> {
  const server = getServer();
  const account = await server.getAccount(sourceAddress);
  const contract = new Contract(CREDIT_VERIFIER_CONTRACT_ID);

  const tx = new TransactionBuilder(account, {
    fee: "100000",
    networkPassphrase: STELLAR_NETWORK_PASSPHRASE,
  })
    .addOperation(contract.call(method, ...args))
    .setTimeout(300)
    .build();

  const simulated = await server.simulateTransaction(tx);
  if (rpc.Api.isSimulationError(simulated)) {
    throw new Error(`Simulation failed: ${simulated.error}`);
  }

  const prepared = rpc.assembleTransaction(tx, simulated).build();
  return prepared.toXDR();
}

export async function simulateContractCall(
  method: string,
  args: xdr.ScVal[],
  sourceAddress: string,
): Promise<rpc.Api.SimulateTransactionSuccessResponse> {
  const server = getServer();
  const account = await server.getAccount(sourceAddress);
  const contract = new Contract(CREDIT_VERIFIER_CONTRACT_ID);

  const tx = new TransactionBuilder(account, {
    fee: "100000",
    networkPassphrase: STELLAR_NETWORK_PASSPHRASE,
  })
    .addOperation(contract.call(method, ...args))
    .setTimeout(300)
    .build();

  const result = await server.simulateTransaction(tx);
  if (rpc.Api.isSimulationError(result)) {
    throw new Error(`Simulation failed: ${result.error}`);
  }
  return result as rpc.Api.SimulateTransactionSuccessResponse;
}

export async function signAndSubmit(txXdr: string): Promise<string> {
  const signed = await signTransaction(txXdr, {
    networkPassphrase: STELLAR_NETWORK_PASSPHRASE,
  });

  const server = getServer();
  const tx = TransactionBuilder.fromXDR(signed.signedTxXdr, STELLAR_NETWORK_PASSPHRASE);
  const response = await server.sendTransaction(tx);

  if (response.status === "ERROR") {
    throw new Error("Transaction submission failed");
  }

  return await pollTransactionStatus(response.hash);
}

async function pollTransactionStatus(
  hash: string,
  maxAttempts = 30,
): Promise<string> {
  const server = getServer();

  for (let i = 0; i < maxAttempts; i++) {
    const result = await server.getTransaction(hash);

    if (result.status === "SUCCESS") {
      return hash;
    }
    if (result.status === "FAILED") {
      throw new Error(`Transaction failed: ${hash}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  throw new Error(`Transaction timed out: ${hash}`);
}

export function addressToScVal(address: string): xdr.ScVal {
  return nativeToScVal(Address.fromString(address), { type: "address" });
}

export function u64ToScVal(value: bigint): xdr.ScVal {
  return nativeToScVal(value, { type: "u64" });
}

export function bytesToScVal(bytes: Buffer): xdr.ScVal {
  return xdr.ScVal.scvBytes(bytes);
}
