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
    fetchLanguageInterpreter
} from './backend/serviceReqsTypes.ts';

const ServiceReqsComponent: React.FC = () => {
    const [audioVisualRequests, setAudioVisualRequests] = useState<AudioVisualRequest[]>([]);
    const [patientTransports, setPatientTransports] = useState<PatientTransport[]>([]);
    const [medicalEquipmentDelivery, setMedicalEquipmentDelivery] = useState<MedicalEquipmentDelivery[]>([]);
    const [maintenance, setMaintenance] = useState<Maintenance[]>([]);
    const [sanitation, setSanitation] = useState<Sanitation[]>([]);
    const [security, setSecurity] = useState<Security[]>([]);
    const [languageInterpreter, setLanguageInterpreter] = useState<LanguageInterpreter[]>([]);

    useEffect(() => {
        async function loadAudioVisualRequests() {
            try {
                const data = await fetchAudioVisualRequests();
                setAudioVisualRequests(data);
            } catch (error) {
                console.error('Error fetching AudioVisualRequests:', error);
            }
        }
        loadAudioVisualRequests();
    }, []);

    useEffect(() => {
        async function loadPatientTransports() {
            try {
                const data = await fetchPatientTransports();
                setPatientTransports(data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        loadPatientTransports();
    }, []);

    useEffect(() => {
        async function loadMedicalEquipmentDelivery() {
            try {
                const data = await fetchMedicalEquipmentDelivery();
                setMedicalEquipmentDelivery(data);
            } catch (error) {
                console.error('Error fetching MedicalEquipmentDelivery:', error);
            }
        }
        loadMedicalEquipmentDelivery();
    }, []);

    useEffect(() => {
        async function loadMaintenance() {
            try {
                const data = await fetchMaintenance();
                setMaintenance(data);
            } catch (error) {
                console.error('Error fetching Maintenance:', error);
            }
        }
        loadMaintenance();
    }, []);

    useEffect(() => {
        async function loadSanitation() {
            try {
                const data = await fetchSanitation();
                setSanitation(data);
            } catch (error) {
                console.error('Error fetching Sanitation:', error);
            }
        }
        loadSanitation();
    }, []);

    useEffect(() => {
        async function loadSecurity() {
            try {
                const data = await fetchSecurity();
                setSecurity(data);
            } catch (error) {
                console.error('Error fetching Security:', error);
            }
        }
        loadSecurity();
    }, []);

    useEffect(() => {
        async function loadLanguageInterpreter() {
            try {
                const data = await fetchLanguageInterpreter();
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
                        {`Room ${item.roomNum} - Item: ${item.equipment} (${new Date(item.serviceReq.requestTime).toLocaleString()})`}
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
                        {`Employee: ${item.serviceReq.employeeID} 
                        Employee Name: ${item.serviceReq.employee?.firstName} ${item.serviceReq.employee?.lastName} 
                        Department: ${item.serviceReq.employee?.department} Room Number: ${item.serviceReq.roomNum} 
                        Language: ${item.language} 
                        Date: ${item.serviceReq.requestTime ? new Date(item.serviceReq.requestTime).toLocaleString() : 'No Date'}`}
                    </div>
                )}
                onSelect={(item) => console.log('Selected Language Interpreter:', item)}
            />

            {/* You can add additional accordions for MedicalEquipmentDelivery, Maintenance, etc. */}
        </div>
    );
};

export default ServiceReqsComponent;
