import { API_ROUTES } from "common/src/constants.ts";
import axios from 'axios';


export interface ServiceReq {
    id?: number; // auto-generated id
    roomNum: number;
    employeeID?: string;
    employee?: Employee;
    requestTime: Date;
    comments?: string;
    priority: string;
    status: string;
    department: string;
    hospital: string;
    languageInterpreter?: LanguageInterpreter;
    security?: Security;
    sanitation?: Sanitation;
    maintenance?: Maintenance;
}

export interface Employee{
    firstName: string;
    lastName: string;
    department: string;
}

export interface AudioVisualRequest {
    serviceReq: ServiceReq;
    type: string;
}

export interface PatientTransport {
    serviceReq: ServiceReq;
    patient: string;
    building: string;
    vehicle: string;
}

export interface MedicalEquipmentDelivery {
    serviceReq: ServiceReq;
    equipment: string;
    quantity: number;
    roomNum: number;
}

export interface Maintenance {
    serviceReq: ServiceReq;
    reason: string;
    category: string;
}

export interface Sanitation {
    serviceReq: ServiceReq;
    sanitationType: string;
    description: string;
}

export interface Security {
    serviceReq: ServiceReq;
    asstNeeded: string;
    needMHP: boolean;
}

export interface LanguageInterpreter {
    serviceReq: ServiceReq;
    patient: string;
    language: string;
}


export async function fetchServiceReq(): Promise<ServiceReq[]> {
    const res = await axios.get('http://localhost:3001' + API_ROUTES.SERVICEREQS);
    return res.data;
}

