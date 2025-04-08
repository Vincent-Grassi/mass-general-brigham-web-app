// fetchAudioVisualRequests.test.ts
import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';
import { fetchAudioVisualRequests } from '../src/components/backend/serviceReqsTypes.ts';

vi.mock('axios'); // mock axios

describe('fetchAudioVisualRequests', () => {
    it('should fetch and return audio visual requests', async () => {
        // Arrange
        const fakeData = [{ serviceReq: { id: 1, roomNum: 101, requestTime: new Date() }, type: 'Projector' }];
        vi.mocked(axios.get).mockResolvedValue({ data: fakeData });

        // Act
        const data = await fetchAudioVisualRequests();

        // Assert
        expect(data).toEqual(fakeData);
        expect(axios.get).toHaveBeenCalledWith(expect.any(String)); // You can check the endpoint URL here if needed
    });

    // Optionally test error handling
    it('should throw error if API call fails', async () => {
        vi.mocked(axios.get).mockRejectedValue(new Error('Network error'));

        await expect(fetchAudioVisualRequests()).rejects.toThrow('Network error');
    });
});
