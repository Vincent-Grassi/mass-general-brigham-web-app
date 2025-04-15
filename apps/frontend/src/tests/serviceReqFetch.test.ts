import { expect, test, describe, vi } from 'vitest';
import axios from 'axios';
import { fetchLanguageInterpreter } from '../components/backend/serviceReqsTypes.ts';
import { submitServiceReq } from '@/components/backend/langform.ts';
import { API_ROUTES } from 'common/src/constants.ts';

describe('fetchLanguageInterpreter', () => {
    test('fetches language interpreters', async () => {
        const mockInterpreters = [
            {
                serviceReq: {
                    roomNum: 101,
                    requestTime: new Date('2025-04-08T12:00:00Z'),
                    employeeID: 'emp123',
                },
                patient: 'John Doe',
                language: 'Spanish',
            },
        ];

        const axiosGetSpy = vi.spyOn(axios, 'get').mockResolvedValue({ data: mockInterpreters });

        const interpreters = await fetchLanguageInterpreter();

        expect(interpreters).toEqual(mockInterpreters);
        expect(axiosGetSpy).toHaveBeenCalledWith(API_ROUTES.LANGUAGE_INTERPRETER);
    });
});

describe('submitServiceReq', () => {
    test('calls axios.post with the correct URL and request payload', async () => {
        const mockRequest = {
            serviceReq: {
                roomNum: 101,
                requestTime: new Date('2025-04-08T12:00:00Z'),
                employeeID: 'emp123',
            },
            patient: 'John Doe',
            language: 'Spanish',
        };

        // Act: Spy on axios.post and override its implementation to return a resolved promise.
        const axiosPostSpy = vi.spyOn(axios, 'post').mockResolvedValue({});

        // Invoke the function with the mock request
        await submitServiceReq(mockRequest);

        // Assert: Verify that axios.post was called with the correct endpoint and data
        expect(axiosPostSpy).toHaveBeenCalledWith(API_ROUTES.LANGUAGE_INTERPRETER, mockRequest);

        // Cleanup: Restore the original implementation of axios.post
        axiosPostSpy.mockRestore();
    });
});
