import {expect, test, describe} from "vitest";
import {API_ROUTES} from "common/src/constants.ts";
import axios from "axios";


test('employee specific id test find', async () => {
    const mockrequest = {
        employeeID:'1000001'
    };

    const url = `http://localhost:3001${API_ROUTES.EMPLOYEE}/id`;
    const res = await axios.get(url,{params: mockrequest});
    expect(res.status).toBe(200)
    expect(res.data).toBeDefined()
    expect(res.data.id).toBe(mockrequest.employeeID);
})

test('employee specific id test fail', async () => {
    const mockrequest = {
        employeeID:'randomid'
    };

    const url = `http://localhost:3001${API_ROUTES.EMPLOYEE}/id`;
    const res = await axios.get(url,{params: mockrequest});
    console.log(res)
    expect(res.status).toBe(201)
    expect(res.data).toBe("");
})


test('POST /servicereqs creates a new service request', async () => {
    const mockRequest = {
        employeeID: '1000001',
        patientName: 'Jane Smith',
        language: 'Spanish',
        department: 'ER',
        roomNum: 101,
        requestTime: new Date().toISOString(),
        comment: 'Urgent interpreter needed'
    };

    const url = `http://localhost:3001${API_ROUTES.SERVICEREQS}`;

    const res = await axios.post(url, mockRequest);

    expect(res.status).toBe(200);
});
