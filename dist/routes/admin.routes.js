"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
/**
 * @swagger
 * /admin/login:
 *   post:
 *     tags:
 *       - Admin
 *     summary: Login admin
 *     description: Admin login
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
 * /admin/doctors:
 *   get:
 *     tags:
 *       - Admin
 *     summary: Get all doctors
 *     description: Get list of all doctors (approved and pending)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [approved, pending, rejected]
 *         description: Filter doctors by approval status
 *     responses:
 *       200:
 *         description: List of doctors
 */
router.get('/doctors', (req, res) => {
    res.json([]);
});
/**
 * @swagger
 * /admin/doctors/{doctorId}/approve:
 *   put:
 *     tags:
 *       - Admin
 *     summary: Approve doctor
 *     description: Approve a pending doctor registration
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: doctorId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the doctor to approve
 *     responses:
 *       200:
 *         description: Doctor approved successfully
 *       404:
 *         description: Doctor not found
 */
router.put('/doctors/:doctorId/approve', (req, res) => {
    res.json({ message: 'Doctor approved' });
});
/**
 * @swagger
 * /admin/patients:
 *   get:
 *     tags:
 *       - Admin
 *     summary: Get all patients
 *     description: List of all registered patients
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *     responses:
 *       200:
 *         description: List of patients
 */
router.get('/patients', (req, res) => {
    res.json([]);
});
/**
 * @swagger
 * /admin/appointments:
 *   get:
 *     tags:
 *       - Admin
 *     summary: Get all appointments
 *     description: View all appointments in the system
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [booked, completed, cancelled]
 *         description: Filter appointments by status
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for filtering appointments
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for filtering appointments
 *     responses:
 *       200:
 *         description: List of appointments
 */
router.get('/appointments', (req, res) => {
    res.json([]);
});
exports.default = router;
