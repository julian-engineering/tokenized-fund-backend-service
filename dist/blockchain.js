"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.provider = exports.wallet = void 0;
const ethers_1 = require("ethers");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const provider = new ethers_1.ethers.JsonRpcProvider(process.env.RPC_URL || 'http://localhost:8545');
exports.provider = provider;
const privateKey = process.env.PRIVATE_KEY || '';
if (!privateKey) {
    throw new Error('PRIVATE_KEY is not set in environment variables');
}
exports.wallet = new ethers_1.ethers.Wallet(privateKey, provider);
