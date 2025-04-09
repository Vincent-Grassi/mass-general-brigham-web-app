import express from 'express';
import request from 'supertest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import router from '../src/routes/serviceReqTypes/language-interpreter.ts'; // Update with the actual path to your router
import PrismaClient from '../src/bin/prisma-client.ts';
import { API_ROUTES } from 'common/src/constants.ts';

// Create a simple Express app to mount your router.
const app = express();
app.use(express.json());
app.use(API_ROUTES.LANGUAGE_INTERPRETER, router);

describe('Language Interpreter API', () => {
    // Restore all mocks after each test.
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('GET /language-interpreter should return language interpreters', async () => {
        // Arrange: Fake data to be returned by Prisma
        const fakeData = [
            {
                id: 1,
                serviceReq: {
                    roomNum: 101,
                    requestTime: '2025-04-08T12:00:00.000Z', // String here
                    employeeID: 'emp123',
                },
                patient: 'John Doe',
                language: 'Spanish',
            },
        ];
        vi.spyOn(PrismaClient.languageInterpreter, 'findMany').mockResolvedValue(fakeData);

        const res = await request(app).get(API_ROUTES.LANGUAGE_INTERPRETER);

        expect(res.status).toBe(200);
        expect(res.body).toEqual(fakeData);
    });

    it('POST /language-interpreter should create a record', async () => {
        const newRequest = {
            serviceReq: {
                roomNum: 101,
                requestTime: '2025-04-08T12:00:00Z',
                employeeID: 'emp123',
            },
            patient: 'John Doe',
            language: 'Spanish',
        };
        const fakeCreatedRecord = {
            id: 1,
            employeeID: newRequest.serviceReq.employeeID,
            roomNum: newRequest.serviceReq.roomNum,
            requestTime: newRequest.serviceReq.requestTime,
            LanguageInterpreter: {
                patient: newRequest.patient,
                language: newRequest.language,
            },
        };

        vi.spyOn(PrismaClient.serviceReq, 'create').mockResolvedValue(fakeCreatedRecord);

        const res = await request(app).post(API_ROUTES.LANGUAGE_INTERPRETER).send(newRequest);

        expect(res.status).toBe(200);
        expect(res.body).toEqual(fakeCreatedRecord);
    });
});
