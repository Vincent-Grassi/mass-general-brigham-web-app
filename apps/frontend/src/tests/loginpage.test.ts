import {expect, test, describe} from "vitest";
import {API_ROUTES} from "common/src/constants.ts";
import axios from "axios";


test('GET /api/assigned', async () => {

    const url = `http://localhost:3001${API_ROUTES.ASSIGNED}`;
    const res = await axios.get(url);
    expect(res.status).toBe(200)
    expect(res.data).toBeDefined()
    console.log(res.data)
})
