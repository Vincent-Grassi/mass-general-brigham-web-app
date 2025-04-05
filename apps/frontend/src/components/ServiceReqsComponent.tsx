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

const ServiceReqsComponent: React.FC = () => {
    const [audioVisualRequests, setAudioVisualRequests] = useState<AudioVisualRequest[]>([]);
    const [patientTransports, setPatientTransports] = useState<PatientTransport[]>([]);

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

            {/* You can add additional accordions for MedicalEquipmentDelivery, Maintenance, etc. */}
        </div>
    );
};

export default ServiceReqsComponent;
