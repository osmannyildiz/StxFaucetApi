import {
  Address,
  broadcastTransaction,
  makeSTXTokenTransfer,
} from "@stacks/transactions";
import { Request, Response } from "express";
import fs from "fs";

export const getHello = async (req: Request, res: Response) => {
  res.json({
    message: "Hello world!",
  });
};

export const postStxRequest = async (req: Request, res: Response) => {
  const address = req.body?.address;

  if (!address) {
    return res.status(400).json({
      message: "Address is required.",
    });
  }

  try {
    Address.parse(address);
  } catch (error) {
    return res.status(400).json({
      message: "Invalid address.",
    });
  }

  const keychainPath = process.env.SOURCE_KEYCHAIN_PATH;
  if (!keychainPath) {
    return res.status(500).json({
      message: "SOURCE_KEYCHAIN_PATH environment variable is not set.",
    });
  }

  let senderKey: string;
  try {
    const keychainData = JSON.parse(fs.readFileSync(keychainPath, "utf8"));
    senderKey = keychainData.keyInfo.privateKey;

    if (!senderKey) {
      throw new Error("Private key not found in keychain file");
    }
  } catch (error) {
    return res.status(500).json({
      message: `Failed to read private key from keychain: ${
        error instanceof Error ? error.message : "Unknown error"
      }`,
    });
  }

  const transaction = await makeSTXTokenTransfer({
    recipient: address,
    amount: 25_000_000n, // 25 STX in microSTX
    memo: "STX Faucet API",
    senderKey,
    network: "testnet",
  });

  const response = await broadcastTransaction({
    transaction,
    network: "testnet",
  });

  res.json({
    message: `Sent 25 STX to ${address}!`,
    txid: response.txid,
    explorerUrl: `https://explorer.hiro.so/txid/0x${response.txid}?chain=testnet`,
  });
};
