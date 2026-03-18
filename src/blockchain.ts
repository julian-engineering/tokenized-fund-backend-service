import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL || 'http://localhost:8545');
const privateKey = process.env.PRIVATE_KEY || '';

if (!privateKey) {
  throw new Error('PRIVATE_KEY is not set in environment variables');
}

export const wallet = new ethers.Wallet(privateKey, provider);
export { provider };
