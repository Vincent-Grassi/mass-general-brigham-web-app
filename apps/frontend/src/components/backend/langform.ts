import axios from 'axios'
import { API_ROUTES } from 'common/src/constants.ts';


export interface langintform{
    employeeID?: string;
    patientName: string;
    language:string;
    department: string;
    roomNum: number;
    requestTime: Date;
    comment?: string;
}

export async function submitlangintRequest(request:langintform){
    await axios.post(API_ROUTES.SERVICEREQS, request);
}