"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ormconfig_1 = require("../ormconfig");
const Investor_1 = require("../entity/Investor");
const router = (0, express_1.Router)();
/**
 * @openapi
 * /investor/personal-information:
 *   post:
 *     tags:
 *      - Investor API
 *     summary: Create investor personal information
 *     description: Creates an investor with personal information (name, address, ID, email, date of birth).
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *               - id
 *               - email
 *               - dateOfBirth
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               id:
 *                 type: string
 *                 description: Personal ID
 *               email:
 *                 type: string
 *               dateOfBirth:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 investor:
 *                   $ref: '#/components/schemas/Investor'
 *       500:
 *         description: Internal server error
 */
router.post('/personal-information', async (req, res) => {
    try {
        const { name, address, id, email, dateOfBirth } = req.body;
        const investorRepo = ormconfig_1.AppDataSource.getRepository(Investor_1.Investor);
        const investor = investorRepo.create({
            name,
            address,
            personalId: id,
            email,
            dateOfBirth,
        });
        await investorRepo.save(investor);
        res.status(200).json({ success: true, investor });
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: 'Internal server error', details: err.message });
        }
        else {
            res.status(500).json({ error: 'Internal server error', details: 'Unknown error' });
        }
    }
});
/**
 * @openapi
 * /investor/all:
 *   get:
 *     tags:
 *      - Investor API
 *     summary: Get all investors
 *     description: Returns a list of all investors in the database.
 *     responses:
 *       200:
 *         description: List of investors
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Investor'
 *       500:
 *         description: Internal server error
 */
router.get('/all', async (_req, res) => {
    try {
        const investorRepo = ormconfig_1.AppDataSource.getRepository(Investor_1.Investor);
        const investors = await investorRepo.find();
        res.status(200).json(investors);
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: 'Internal server error', details: err.message });
        }
        else {
            res.status(500).json({ error: 'Internal server error', details: 'Unknown error' });
        }
    }
});
exports.default = router;
