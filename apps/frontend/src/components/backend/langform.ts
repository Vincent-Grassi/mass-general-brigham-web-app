import axios from 'axios'; // HTTP client
import { API_ROUTES } from 'common/src/constants.ts'; // API endpoints
import { LanguageInterpreter } from './serviceReqsTypes.ts'; // type defs

// Language interpreter form data
export interface langintform {
    employeeID?: string;
    patientName: string;
    language: string;
    department: string;
    roomNum: number;
    requestTime: Date;
    comment?: string;
}

// Employee ID payload
export interface employeeID {
    employeeID: string;
}

// Post a language interpreter request (langintform)
export async function submitlangintRequest(request: langintform) {
    await axios.post(API_ROUTES.SERVICEREQS, request);
}

// Post a language interpreter request (LanguageInterpreter type)
export async function submitServiceReq(request: LanguageInterpreter) {
    await axios.post(API_ROUTES.LANGUAGE_INTERPRETER, request);
}

// Verify an employee ID
export async function checkEmployeeID(request: employeeID) {
    const url = `${API_ROUTES.EMPLOYEE}/id`;
    return await axios.get(url, { params: request });
}
