import { API_ROUTES } from "common/src/constants.ts";
import axios from 'axios';

// --- Interfaces ---
// Base service request interface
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

// AudioVisualRequest uses a service request and adds a type
export interface AudioVisualRequest {
    serviceReq: ServiceReq;
    type: string;
}

// PatientTransport with patient and location details
export interface PatientTransport {
    serviceReq: ServiceReq;
    patient: string;
    building: string;
    vehicle: string;
}

// MedicalEquipmentDelivery with equipment details and room num
export interface MedicalEquipmentDelivery {
    serviceReq: ServiceReq;
    equipment: string;
    quantity: number;
    roomNum: number;
}

// Maintenance request info
export interface Maintenance {
    serviceReq: ServiceReq;
    reason: string;
    category: string;
}

// Sanitation request info
export interface Sanitation {
    serviceReq: ServiceReq;
    sanitationType: string;
    description: string;
}

// Security request info
export interface Security {
    serviceReq: ServiceReq;
    asstNeeded: string;
    needMHP: boolean;
}

// LanguageInterpreter with patient and language details
export interface LanguageInterpreter {
    serviceReq: ServiceReq;
    patient: string;
    language: string;
}

// --- API Fetch Functions ---
// Get audio visual requests from API
export async function fetchAudioVisualRequests(): Promise<AudioVisualRequest[]> {
    const res = await axios.get(API_ROUTES.AUDIO_VISUAL_REQUESTS);
    return res.data;
}

// Get patient transport data
export async function fetchPatientTransports(): Promise<PatientTransport[]> {
    const res = await axios.get(API_ROUTES.PATIENT_TRANSPORT);
    return res.data;
}

// Get medical equipment delivery details
export async function fetchMedicalEquipmentDelivery(): Promise<MedicalEquipmentDelivery[]> {
    const res = await axios.get(API_ROUTES.MEDICAL_EQUIPMENT_DELIVERY);
    return res.data;
}

// Get maintenance requests
export async function fetchMaintenance(): Promise<Maintenance[]> {
    const res = await axios.get(API_ROUTES.MAINTENANCE);
    return res.data;
}

// Get sanitation requests
export async function fetchSanitation(): Promise<Sanitation[]> {
    const res = await axios.get(API_ROUTES.SANITATION);
    return res.data;
}

// Get security requests
export async function fetchSecurity(): Promise<Security[]> {
    const res = await axios.get('http://localhost:3001' + API_ROUTES.SECURITY);
    return res.data;
}
export async function fetchServiceReq(): Promise<ServiceReq[]> {
    const res = await axios.get('http://localhost:3001' + API_ROUTES.SERVICEREQS);
    return res.data;
}

// Get language interpreter requests
export async function fetchLanguageInterpreter(): Promise<LanguageInterpreter[]> {
    const res = await axios.get('http://localhost:3001' + API_ROUTES.LANGUAGE_INTERPRETER);
    return res.data;
}


