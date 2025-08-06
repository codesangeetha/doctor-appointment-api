"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.specs = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Doctor Appointment Booking API',
            version: '1.0.0',
            description: 'API documentation for Doctor Appointment System',
        },
        servers: [
            {
                url: 'http://localhost:3000/api/v1',
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                Patient: {
                    type: 'object',
                    properties: {
                        name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        password: { type: 'string' },
                        phone: { type: 'string' },
                        gender: { type: 'string', enum: ['male', 'female', 'other'] },
                        dateOfBirth: { type: 'string', format: 'date' },
                        address: { type: 'string' },
                        bloodGroup: { type: 'string' },
                        allergies: { type: 'string' }
                    },
                    required: ['name', 'email', 'password', 'phone']
                },
                Doctor: {
                    type: 'object',
                    properties: {
                        name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        password: { type: 'string' },
                        phone: { type: 'string' },
                        gender: { type: 'string', enum: ['male', 'female', 'other'] },
                        specialization: { type: 'string' },
                        experience: { type: 'number' },
                        qualifications: { type: 'string' },
                        consultationFee: { type: 'number' }
                    },
                    required: ['name', 'email', 'password', 'phone', 'specialization']
                },
                Appointment: {
                    type: 'object',
                    properties: {
                        doctorId: { type: 'string' },
                        date: { type: 'string', format: 'date' },
                        time: { type: 'string' },
                        reason: { type: 'string' }
                    },
                    required: ['doctorId', 'date', 'time']
                },
                Error: {
                    type: 'object',
                    properties: {
                        message: { type: 'string' },
                        code: { type: 'number' }
                    }
                }
            }
        },
        security: [{
                bearerAuth: []
            }]
    },
    apis: ['./src/routes/*.ts'],
};
exports.specs = (0, swagger_jsdoc_1.default)(swaggerOptions);
