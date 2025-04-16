// ServiceReqsAccordions.tsx
import React, { useState, useEffect } from 'react';
import Accordion from './Accordion';

import {
    AudioVisualRequest,
    PatientTransport,
    MedicalEquipmentDelivery,
    Maintenance,
    Sanitation,
    Security,
    LanguageInterpreter,
    fetchAudioVisualRequests,
    fetchPatientTransports,
    fetchMedicalEquipmentDelivery,
    fetchMaintenance,
    fetchSanitation,
    fetchSecurity,
    fetchLanguageInterpreter,
} from './backend/serviceReqsTypes.ts';

const ServiceReqsComponent: React.FC = () => {
    const [audioVisualRequests, setAudioVisualRequests] = useState<AudioVisualRequest[]>([]);
    const [patientTransports, setPatientTransports] = useState<PatientTransport[]>([]);
    const [medicalEquipmentDelivery, setMedicalEquipmentDelivery] = useState<
        MedicalEquipmentDelivery[]
    >([]);
    const [maintenance, setMaintenance] = useState<Maintenance[]>([]);
    const [sanitation, setSanitation] = useState<Sanitation[]>([]);
    const [security, setSecurity] = useState<Security[]>([]);
    const [languageInterpreter, setLanguageInterpreter] = useState<LanguageInterpreter[]>([]);

    useEffect(() => {
        async function loadAudioVisualRequests(): Promise<void> {
            try {
                const data: AudioVisualRequest[] = await fetchAudioVisualRequests();
                setAudioVisualRequests(data);
            } catch (error) {
                console.error('Error fetching AudioVisualRequests:', error);
            }
        }
        loadAudioVisualRequests();
    }, []);

    useEffect((): void => {
        async function loadPatientTransports(): Promise<void> {
            try {
                const data: PatientTransport[] = await fetchPatientTransports();
                setPatientTransports(data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        loadPatientTransports();
    }, []);

    useEffect((): void => {
        async function loadMedicalEquipmentDelivery(): Promise<void> {
            try {
                const data: MedicalEquipmentDelivery[] = await fetchMedicalEquipmentDelivery();
                setMedicalEquipmentDelivery(data);
            } catch (error) {
                console.error('Error fetching MedicalEquipmentDelivery:', error);
            }
        }
        loadMedicalEquipmentDelivery();
    }, []);

    useEffect((): void => {
        async function loadMaintenance(): Promise<void> {
            try {
                const data: Maintenance[] = await fetchMaintenance();
                setMaintenance(data);
            } catch (error) {
                console.error('Error fetching Maintenance:', error);
            }
        }
        loadMaintenance();
    }, []);

    useEffect((): void => {
        async function loadSanitation(): Promise<void> {
            try {
                const data: Sanitation[] = await fetchSanitation();
                setSanitation(data);
            } catch (error) {
                console.error('Error fetching Sanitation:', error);
            }
        }
        loadSanitation();
    }, []);

    useEffect((): void => {
        async function loadSecurity() {
            try {
                const data: Security[] = await fetchSecurity();
                setSecurity(data);
            } catch (error) {
                console.error('Error fetching Security:', error);
            }
        }
        loadSecurity();
    }, []);

    useEffect((): void => {
        async function loadLanguageInterpreter(): Promise<void> {
            try {
                const data: LanguageInterpreter[] = await fetchLanguageInterpreter();
                setLanguageInterpreter(data);
            } catch (error) {
                console.error('Error fetching LanguageInterpreter:', error);
            }
        }
        loadLanguageInterpreter();
    }, []);

    return (
        <div>
            {/* Audio Visual Requests Accordion */}
            <Accordion<AudioVisualRequest>
                title="Audio Visual Requests"
                items={audioVisualRequests}
                renderItem={(item: AudioVisualRequest) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - ${item.type} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item: AudioVisualRequest) =>
                    console.log('Selected AudioVisualRequest:', item)
                }
            />

            {/* Patient Transport Requests Accordion */}
            <Accordion<PatientTransport>
                title="Patient Transport Requests"
                items={patientTransports}
                renderItem={(item: PatientTransport) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Patient: ${item.patient} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item: PatientTransport) =>
                    console.log('Selected PatientTransport:', item)
                }
            />

            {/* Medical Equipment Delivery Requests Accordion */}
            <Accordion<MedicalEquipmentDelivery>
                title="Medical Equipment Delivery"
                items={medicalEquipmentDelivery}
                renderItem={(item: MedicalEquipmentDelivery) => (
                    <div>
                        {`Room ${item.roomNum} - Item: ${item.equipment} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item: MedicalEquipmentDelivery): void =>
                    console.log('Selected MedicalEquipment:', item)
                }
            />

            {/* Maintenance Requests Accordion */}
            <Accordion<Maintenance>
                title="Maintenance"
                items={maintenance}
                renderItem={(item: Maintenance) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Reason: ${item.reason} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item: Maintenance): void => console.log('Selected Maintenance:', item)}
            />

            {/* Sanitation */}
            <Accordion<Sanitation>
                title="Sanitation Requests"
                items={sanitation}
                renderItem={(item: Sanitation) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Reason: ${item.reason} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item: Sanitation): void => console.log('Selected Sanitation:', item)}
            />

            {/* Security */}
            <Accordion<Security>
                title="Security Requests"
                items={security}
                renderItem={(item: Security) => (
                    <div>
                        {`Room ${item.serviceReq.roomNum} - Reason: ${item.reason} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
                    </div>
                )}
                onSelect={(item: Security): void => console.log('Selected Sanitation:', item)}
            />

            {/* Langauge Interpreter */}
            <Accordion<LanguageInterpreter>
                title="Language Interpreter Requests"
                items={languageInterpreter}
                renderItem={(item: LanguageInterpreter) => (
                    <div>
                        {`Employee: ${item.serviceReq.employeeID} 
                        Employee Name: ${item.serviceReq.employee?.firstName} ${item.serviceReq.employee?.lastName} 
                        Department: ${item.serviceReq.employee?.department} Room Number: ${item.serviceReq.roomNum} 
                        Language: ${item.language} 
                        Date: ${item.serviceReq.requestTime ? new Date(item.serviceReq.requestTime).toLocaleString() : 'No Date'}`}
                    </div>
                )}
                onSelect={(item: LanguageInterpreter) =>
                    console.log('Selected Language Interpreter:', item)
                }
            />

            {/* You can add additional accordions for MedicalEquipmentDelivery, Maintenance, etc. */}
        </div>
    );
};

export default ServiceReqsComponent;
