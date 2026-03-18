import { Router } from 'express';
import { ethers } from 'ethers';
import { FundManagerABI } from '../contracts/FundManagerABI';
import { wallet } from '../blockchain';

const router = Router();

const contractAddress = process.env.FUND_MANAGER_ADDRESS || '';
const fundManager = new ethers.Contract(contractAddress, FundManagerABI, wallet);

/**
 * @openapi
 * /fund/subscribe:
 *   post:
 *     tags:
 *      - Fund Manager API
 *     summary: Subscribe to the fund
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: integer
 *                 description: Amount to subscribe
 *     responses:
 *       200:
 *         description: Subscription successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 txHash:
 *                   type: string
 */
router.post('/subscribe', async (req, res) => {
  const { amount } = req.body;
  try {
    const tx = await fundManager.subscribe(amount);
    await tx.wait();
    res.json({ success: true, txHash: tx.hash });
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).json({ error: err.message });
    } else {
      res.status(500).json({ error: 'An unknown error occurred' });
    }
  }
});

/**
 * @openapi
 * /fund/redeem:
 *   post:
 *     tags:
 *      - Fund Manager API
 *     summary: Redeem from the fund
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: integer
 *                 description: Amount to redeem
 *     responses:
 *       200:
 *         description: Redemption successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 txHash:
 *                   type: string
 */
router.post('/redeem', async (req, res) => {
  const { amount } = req.body;
  try {
    const tx = await fundManager.redeem(amount);
    await tx.wait();
    res.json({ success: true, txHash: tx.hash });
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).json({ error: err.message });
    } else {
      res.status(500).json({ error: 'An unknown error occurred' });
    }
  }
});

/**
 * @openapi
 * /fund/distribute-dividends:
 *   post:
 *     tags:
 *      - Fund Manager API
 *     responses:
 *       200:
 *         description: Dividends distributed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 txHash:
 *                   type: string
 */
router.post('/distribute-dividends', async (_req, res) => {
  try {
    const tx = await fundManager.distributeDividends();
    await tx.wait();
    res.json({ success: true, txHash: tx.hash });
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).json({ error: err.message });
    } else {
      res.status(500).json({ error: 'An unknown error occurred' });
    }
  }
});

export default router;
