"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
/**
 * @swagger
 * /doctor/register:
 *   post:
 *     tags:
 *       - Doctor
 *     summary: Register a new doctor
 *     description: Register as a new doctor (awaits admin approval)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Doctor'
 *     responses:
 *       201:
 *         description: Doctor registration request submitted
 *       400:
 *         description: Bad request
 */
router.post('/register', (req, res) => {
    res.status(201).json({ message: 'Doctor registration request submitted' });
});
/**
 * @swagger
 * /doctor/login:
 *   post:
 *     tags:
 *       - Doctor
 *     summary: Login doctor
 *     description: Authenticate a doctor and get JWT token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *             required:
 *               - email
 *               - password
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', (req, res) => {
    res.json({ token: 'jwt_token', message: 'Login successful' });
});
/**
 * @swagger
 * /doctor/availability:
 *   post:
 *     tags:
 *       - Doctor
 *     summary: Set availability
 *     description: Set available time slots for appointment booking
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               availability:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     day:
 *                       type: string
 *                       enum: [Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday]
 *                     slots:
 *                       type: array
 *                       items:
 *                         type: string
 *     responses:
 *       200:
 *         description: Availability updated successfully
 */
router.post('/availability', (req, res) => {
    res.json({ message: 'Availability updated' });
});
/**
 * @swagger
 * /doctor/appointments:
 *   get:
 *     tags:
 *       - Doctor
 *     summary: Get doctor's appointments
 *     description: Get all appointments for the logged-in doctor
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter appointments by date
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [upcoming, past, all]
 *         description: Filter appointments by status
 *     responses:
 *       200:
 *         description: List of appointments
 */
router.get('/appointments', (req, res) => {
    res.json([]);
});
exports.default = router;
