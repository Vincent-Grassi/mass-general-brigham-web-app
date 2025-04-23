import { API_ROUTES } from "common/src/constants.ts";
import axios from 'axios';

// Interfaces for Forms and sending data from frontend to backend

// Service Request Interface
export interface ServiceReq {
    id?: number;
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

// Employee Interface
export interface Employee{
    firstName: string;
    lastName: string;
    department: string;
}

// AudioVisual Interface
export interface AudioVisualRequest {
    serviceReq: ServiceReq;
    type: string;
}

// Patient Transport Interface
export interface PatientTransport {
    serviceReq: ServiceReq;
    patient: string;
    building: string;
    vehicle: string;
}

// Medical Equipment Delivery Interface
export interface MedicalEquipmentDelivery {
    serviceReq: ServiceReq;
    equipment: string;
    quantity: number;
    roomNum: number;
}

// Maintenance Interface
export interface Maintenance {
    serviceReq: ServiceReq;
    reason: string;
    category: string;
}

// Sanitation Interface
export interface Sanitation {
    serviceReq: ServiceReq;
    sanitationType: string;
    description: string;
}

// Security Interface
export interface Security {
    serviceReq: ServiceReq;
    asstNeeded: string;
    needMHP: boolean;
}

// Language Interpreter Interface
export interface LanguageInterpreter {
    serviceReq: ServiceReq;
    patient: string;
    language: string;
}

/**
 * Function to fetch service requests from the backend
 * Sends a promise of interface ServiceReq
 */
export async function fetchServiceReq(): Promise<ServiceReq[]> {
    // Update base URL for production to CloudFront domain
    const baseUrl =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            ? 'http://localhost:3001'  // Local development
            : 'https://d1c7tggz7ivl8h.cloudfront.net';  // Production API URL using CloudFront

    const res = await axios.get(`${baseUrl}${API_ROUTES.SERVICEREQS}`);
    return res.data;
}

