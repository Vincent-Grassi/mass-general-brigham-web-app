import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

// Interfaces for Forms and sending data from frontend to backend

// Service Request Interface
export interface ServiceReq {
    id?: number;
    roomNum: string;
    employeeID?: string;
    creator?: Employee;
    assigneeID: string | null;
    assignee?: Employee;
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
    medicalEquipmentDelivery?: MedicalEquipmentDelivery;
    patientTransport?: PatientTransport;
    audioVisualRequest?: AudioVisualRequest;
}

// Employee Interface
export interface Employee {
    id: string;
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
    vehicle: string;
}

// Medical Equipment Delivery Interface
export interface MedicalEquipmentDelivery {
    serviceReq: ServiceReq;
    equipment: string;
    quantity: string;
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

export interface FormConstructor {
    formType: string;
    extendedFormData: specificFieldType[];
}

export type ExtendedData = Record<string, string | number | boolean>;

export interface ServiceRequest {
    id?: number;
    department: string;
    roomNum: string;
    requestTime: Date;
    comments?: string;
    status: string;
    priority: string;
    hospital: string;
    employeeID?: string;
    assigneeID: string | null;
    assignee?: Employee;
    formType: string;
    extendedFormData: JSON;
}

export interface specificFieldType {
    type: string;
    name: string;
    label: string;
    options?: [[string, string]];
}


export function convertExtendedData(val: unknown): ExtendedData {
    if (val && typeof val === "object" && !Array.isArray(val)) {
        const src = val as Record<string, unknown>;
        const out: ExtendedData = {};
        for (const [key, val] of Object.entries(src)) {
            out[key] = typeof val === "string" || typeof val === "number" || typeof val === "boolean" ? val : JSON.stringify(val);
        }
        return out;
    }
    return {};
}

/**
 * Function to fetch service requests from the backend
 * Sends a promise of interface ServiceReq
 */
export async function fetchServiceReq(): Promise<ServiceReq[]> {
    const res = await axios.get(API_ROUTES.SERVICEREQS);
    return res.data;
}

export async function fetchServiceRequest(): Promise<ServiceRequest[]> {
    const res = await axios.get(API_ROUTES.SERVICE_REQUEST);
    return res.data;
}

