import axios from 'axios'
import { API_ROUTES } from 'common/src/constants.ts';
import {LanguageInterpreter} from './serviceReqsTypes.ts'


export interface langintform{
    employeeID?: string;
    patientName: string;
    language:string;
    department: string;
    roomNum: number;
    requestTime: Date;
    comment?: string;
}


export interface employeeID{
    employeeID: string;
}

export async function submitlangintRequest(request:langintform){
    await axios.post(API_ROUTES.SERVICEREQS, request);
}

export async function submitServiceReq(request:LanguageInterpreter){
    await axios.post(API_ROUTES.SERVICEREQS, request);
}

export async function checkEmployeeID(request:employeeID){
    const url = `${API_ROUTES.EMPLOYEE}/id`;
    return await axios.get(url, {
        params:request
    });
}