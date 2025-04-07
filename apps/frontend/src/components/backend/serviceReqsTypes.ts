import {API_ROUTES} from "common/src/constants.ts";
import axios from 'axios'


// serviceReqTypes.ts
export interface ServiceReq{
    id?: number;
    roomNum: number;
    employeeID?: string;
    requestTime: Date;
}

export interface AudioVisualRequest{
    serviceReq: ServiceReq;
    type: string;
}

export interface PatientTransport{
    serviceReq: ServiceReq;
    patient: string;
    building: string;
    vehicle: string;
}

export interface MedicalEquipmentDelivery{
    serviceReq: ServiceReq;
    equipment: string;
    quantity: number;
    roomNum: number;
}

export interface Maintenance{
    serviceReq: ServiceReq;
    reason: string;
}

export interface Sanitation{
    serviceReq: ServiceReq;
    reason: string;
}

export interface Security{
    serviceReq: ServiceReq;
    reason: string;
}

export interface LanguageInterpreter{
    serviceReq: ServiceReq;
    patient: string;
    language: string;
}


export async function fetchAudioVisualRequests(): Promise<AudioVisualRequest[]> {
    const res = await axios.get(API_ROUTES.AUDIO_VISUAL_REQUESTS);
    return res.data;
}

export async function fetchPatientTransports(): Promise<PatientTransport[]> {
    const res = await axios.get(API_ROUTES.PATIENT_TRANSPORT);
    return res.data;
}

export async function fetchMedicalEquipmentDelivery(): Promise<MedicalEquipmentDelivery[]> {
    const res = await axios.get(API_ROUTES.MEDICAL_EQUIPMENT_DELIVERY);
    return res.data;
}

export async function fetchMaintenance(): Promise<Maintenance[]> {
    const res = await axios.get(API_ROUTES.MAINTENANCE);
    return res.data;
}

export async function fetchSanitation(): Promise<Sanitation[]> {
    const res = await axios.get(API_ROUTES.SANITATION);
    return res.data;
}

export async function fetchSecurity(): Promise<Security[]> {
    const res = await axios.get(API_ROUTES.SECURITY);
    return res.data;
}

export async function fetchLanguageInterpreter(): Promise<LanguageInterpreter[]> {
    const res = await axios.get(API_ROUTES.LANGUAGE_INTERPRETER);
    // Log the requestTime of the first record, if it exists
    console.log(res.data[0]?.serviceReq?.requestTime);
    return res.data;
}