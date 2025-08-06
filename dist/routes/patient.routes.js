"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
/**
 * @swagger
 * /patient/register:
 *   post:
 *     tags:
 *       - Patient
 *     summary: Register a new patient
 *     description: Register a new patient in the system
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Patient'
 *     responses:
 *       201:
 *         description: Patient registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Patient registered successfully
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/register', (req, res) => {
    res.status(201).json({ message: 'Patient registered successfully' });
});
/**
 * @swagger
 * /patient/login:
 *   post:
 *     tags:
 *       - Patient
 *     summary: Login patient
 *     description: Authenticate a patient and get JWT token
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
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                 message:
 *                   type: string
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', (req, res) => {
    res.json({ token: 'jwt_token', message: 'Login successful' });
});
/**
 * @swagger
 * /patient/doctors:
 *   get:
 *     tags:
 *       - Patient
 *     summary: Get all doctors
 *     description: Get list of all approved doctors
 *     parameters:
 *       - in: query
 *         name: specialization
 *         schema:
 *           type: string
 *         description: Filter doctors by specialization
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of doctors
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Doctor'
 */
router.get('/doctors', (req, res) => {
    res.json([]);
});
/**
 * @swagger
 * /patient/appointments:
 *   post:
 *     tags:
 *       - Patient
 *     summary: Book an appointment
 *     description: Book an appointment with a doctor
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Appointment'
 *     responses:
 *       201:
 *         description: Appointment booked successfully
 *   get:
 *     tags:
 *       - Patient
 *     summary: Get patient's appointments
 *     description: View patient's upcoming and past appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
router.post('/appointments', (req, res) => {
    res.status(201).json({ message: 'Appointment booked successfully' });
});
router.get('/appointments', (req, res) => {
    res.json([]);
});
exports.default = router;
