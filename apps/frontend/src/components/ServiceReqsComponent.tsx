// ServiceReqsAccordions.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import Accordion from './Accordion';

// Define TypeScript interfaces for your specialized request types.
// Adjust these to match your API response shape.
interface ServiceReq {
    id: number;
    roomNum: number;
    requestTime: string;
    employeeID?: string;
}

interface AudioVisualRequest {
    id: number;
    serviceReq: ServiceReq;
    type: string;
}

interface PatientTransport {
    id: number;
    serviceReq: ServiceReq;
    patient: string;
    building: string;
    vehicle: string;
}

interface MedicalEquipmentDelivery {
    id: number;
    serviceReq: ServiceReq;
    equipment: string;
    quantity: number;
    roomNum: number;
}

interface Maintenance {
    id: number;
    serviceReq: ServiceReq;
    reason: string;
}

interface Sanitation {
    id: number;
    serviceReq: ServiceReq;
    reason: string;
}

interface Security {
    id: number;
    serviceReq: ServiceReq;
    reason: string;
}

interface LanguageInterpreter {
    id: number;
    serviceReq: ServiceReq;
    patient: string;
    language: string;
}

const ServiceReqsComponent: React.FC = () => {
    const [audioVisualRequests, setAudioVisualRequests] = useState<AudioVisualRequest[]>([]);
    const [patientTransports, setPatientTransports] = useState<PatientTransport[]>([]);
    const [medicalEquipmentDelivery, setMedicalEquipmentDelivery] = useState<MedicalEquipmentDelivery[]>([]);
    const [maintenance, setMaintenance] = useState<Maintenance[]>([]);
    const [sanitation, setSanitation] = useState<Sanitation[]>([]);
    const [security, setSecurity] = useState<Security[]>([]);
    const [languageInterpreter, setLanguageInterpreter] = useState<LanguageInterpreter[]>([]);

    // Fetch AudioVisualRequests
    useEffect(() => {
        async function fetchAV() {
            try {
                const res = await axios.get(API_ROUTES.AUDIO_VISUAL_REQUESTS);
                setAudioVisualRequests(res.data);
            } catch (error) {
                console.error('Error fetching AudioVisualRequests:', error);
            }
        }
        fetchAV();
    }, []);

    // Fetch PatientTransports
    useEffect(() => {
        async function fetchPT() {
            try {
                const res = await axios.get(API_ROUTES.PATIENT_TRANSPORT);
                setPatientTransports(res.data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        fetchPT();
    }, []);

    useEffect(() => {
        async function fetchMED() {
            try {
                const res = await axios.get(API_ROUTES.MEDICAL_EQUIPMENT_DELIVERY);
                setMedicalEquipmentDelivery(res.data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        fetchMED();
    }, []);

    useEffect(() => {
        async function fetchMAINT() {
            try {
                const res = await axios.get(API_ROUTES.MAINTENANCE);
                setMaintenance(res.data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        fetchMAINT();
    }, []);

    useEffect(() => {
        async function fetchSAN() {
            try {
                const res = await axios.get(API_ROUTES.SANITATION);
                setSanitation(res.data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        fetchSAN();
    }, []);

    useEffect(() => {
        async function fetchSEC() {
            try {
                const res = await axios.get(API_ROUTES.SECURITY);
                setSecurity(res.data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        fetchSEC();
    }, []);

    useEffect(() => {
        async function fetchLANG() {
            try {
                const res = await axios.get(API_ROUTES.LANGUAGE_INTERPRETER);
                setLanguageInterpreter(res.data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        fetchLANG();
    }, []);


    return (
        <div>
            {/* Audio Visual Requests Accordion */}
            <Accordion<AudioVisualRequest>
                title="Audio Visual Requests"
                items={audioVisualRequests}
                renderItem={(item) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - ${item.type} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item) => console.log('Selected AudioVisualRequest:', item)}
            />

            {/* Patient Transport Requests Accordion */}
            <Accordion<PatientTransport>
                title="Patient Transport Requests"
                items={patientTransports}
                renderItem={(item) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Patient: ${item.patient} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item) => console.log('Selected PatientTransport:', item)}
            />

            {/* Medical Equipment Delivery Requests Accordion */}
            <Accordion<MedicalEquipmentDelivery>
                title="Medical Equipment Delivery"
                items={medicalEquipmentDelivery}
                renderItem={(item) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Item: ${item.equipment} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item) => console.log('Selected MedicalEquipment:', item)}
            />

            {/* Maintenance Requests Accordion */}
            <Accordion<Maintenance>
                title="Maintenance"
                items={maintenance}
                renderItem={(item) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Reason: ${item.reason} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item) => console.log('Selected Maintenance:', item)}
            />

            {/* Sanitation */}
            <Accordion<Sanitation>
                title="Sanitation Requests"
                items={sanitation}
                renderItem={(item) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Reason: ${item.reason} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item) => console.log('Selected Sanitation:', item)}
            />

            {/* Security */}
            <Accordion<Security>
                title="Security Requests"
                items={security}
                renderItem={(item) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Reason: ${item.reason} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item) => console.log('Selected Sanitation:', item)}
            />

            {/* Langauge Interpreter */}
            <Accordion<LanguageInterpreter>
                title="Language Interpreter Requests"
                items={languageInterpreter}
                renderItem={(item) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Language: ${item.language} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item) => console.log('Selected Language Interpreter:', item)}
            />

            {/* You can add additional accordions for MedicalEquipmentDelivery, Maintenance, etc. */}
        </div>
    );
};

export default ServiceReqsComponent;
