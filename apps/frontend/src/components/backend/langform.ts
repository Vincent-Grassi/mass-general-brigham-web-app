import axios from 'axios'; // HTTP client
import { API_ROUTES } from 'common/src/constants.ts'; // API endpoints
import {LanguageInterpreter, Sanitation, Security} from './serviceReqsTypes.ts'; // type defs


// Employee ID payload
export interface employeeID {
    employeeID: string;
}

// Post a language interpreter request (LanguageInterpreter type)
export async function submitLanguageRequest(request: LanguageInterpreter) {
    await axios.post("http://localhost:3001" + API_ROUTES.LANGUAGE_INTERPRETER, request);
}

// Post a language interpreter request (Security type)
export async function submitSecurityRequest(request: Security) {
    await axios.post("http://localhost:3001" + API_ROUTES.SECURITY, request);
}

export async function submitSanitationRequest(request: {
    serviceReq: {
        employeeID: string | undefined;
        roomNum: number;
        requestTime: Date;
        comments: string | undefined;
        status: string | undefined;
        priority: string | undefined;
        department: string | undefined;
        hospital: string | undefined;
    };
    sanitationType: string | undefined;
    description: string | undefined;
}) {
    await axios.post('http://localhost:3001' + API_ROUTES.SANITATION, request);
}

// Verify an employee ID
export async function checkEmployeeID(request: employeeID) {
    const url = `${API_ROUTES.EMPLOYEE}/id`;
    return await axios.get(url, { params: request });
}
