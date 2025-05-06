import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

// Interfaces for Forms and sending data from frontend to backend

// Employee Interface
export interface Employee {
    id: string;
    firstName: string;
    lastName: string;
    department: string;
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
 * Sends a promise of interface ServiceRequest
 */
export async function fetchServiceRequest(): Promise<ServiceRequest[]> {
    const res = await axios.get(API_ROUTES.SERVICE_REQUEST);
    return res.data;
}

