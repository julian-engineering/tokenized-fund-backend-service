"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ethers_1 = require("ethers");
const ComplianceManagerABI_1 = require("../contracts/ComplianceManagerABI");
const blockchain_1 = require("../blockchain");
const router = (0, express_1.Router)();
const contractAddress = process.env.COMPLIANCE_MANAGER_ADDRESS || '';
const complianceManager = new ethers_1.ethers.Contract(contractAddress, ComplianceManagerABI_1.ComplianceManagerABI, blockchain_1.wallet);
// POST /compliance/add-investor
router.post('/add-investor', async (req, res) => {
    const { investor } = req.body;
    /**
     * @openapi
     * /compliance/add-investor:
     *   post:
     *     tags:
     *      - Compliance Manager API
     *     summary: Add a new investor
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               investor:
     *                 type: string
     *                 description: Wallet address of the investor
     *     responses:
     *       200:
     *         description: Investor added successfully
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
    try {
        const tx = await complianceManager.addInvestor(investor);
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: err.message });
        }
        else {
            res.status(500).json({ error: 'An unknown error occurred' });
        }
    }
});
// POST /compliance/remove-investor
router.post('/remove-investor', async (req, res) => {
    const { investor } = req.body;
    /**
     * @openapi
     * /compliance/remove-investor:
     *   post:
     *     tags:
     *      - Compliance Manager API
     *     summary: Remove an investor
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               investor:
     *                 type: string
     *                 description: Wallet address of the investor
     *     responses:
     *       200:
     *         description: Investor removed successfully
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
    try {
        const tx = await complianceManager.removeInvestor(investor);
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: err.message });
        }
        else {
            res.status(500).json({ error: 'An unknown error occurred' });
        }
    }
});
// POST /compliance/freeze-investor
router.post('/freeze-investor', async (req, res) => {
    const { investor } = req.body;
    /**
     * @openapi
     * /compliance/freeze-investor:
     *   post:
     *     tags:
     *      - Compliance Manager API
     *     summary: Freeze an investor account
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               investor:
     *                 type: string
     *                 description: Wallet address of the investor
     *     responses:
     *       200:
     *         description: Investor account frozen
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
    try {
        const tx = await complianceManager.freezeInvestor(investor);
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: err.message });
        }
        else {
            res.status(500).json({ error: 'An unknown error occurred' });
        }
    }
});
// POST /compliance/unfreeze-investor
router.post('/unfreeze-investor', async (req, res) => {
    const { investor } = req.body;
    /**
     * @openapi
     * /compliance/unfreeze-investor:
     *   post:
     *     tags:
     *      - Compliance Manager API
     *     summary: Unfreeze an investor account
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               investor:
     *                 type: string
     *                 description: Wallet address of the investor
     *     responses:
     *       200:
     *         description: Investor account unfrozen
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
    try {
        const tx = await complianceManager.unfreezeInvestor(investor);
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: err.message });
        }
        else {
            res.status(500).json({ error: 'An unknown error occurred' });
        }
    }
});
// POST /compliance/set-max-holding-limit
router.post('/set-max-holding-limit', async (req, res) => {
    const { limit } = req.body;
    /**
     * @openapi
     * /compliance/set-max-holding-limit:
     *   post:
     *     tags:
     *      - Compliance Manager API
     *     summary: Set maximum holding limit for investors
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               limit:
     *                 type: integer
     *                 description: Maximum holding limit
     *     responses:
     *       200:
     *         description: Max holding limit set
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
    try {
        const tx = await complianceManager.setMaxHoldingLimit(limit);
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: err.message });
        }
        else {
            res.status(500).json({ error: 'An unknown error occurred' });
        }
    }
});
exports.default = router;
