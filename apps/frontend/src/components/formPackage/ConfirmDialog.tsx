import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog.tsx';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import {
    LanguageInterpreter,
    Maintenance,
    MedicalEquipmentDelivery,
    Sanitation,
    Security,
    PatientTransport,
    AudioVisualRequest,
} from './FormInterfaces';

interface ConfirmDialogProps {
    open: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    selectedInterpreter:
        | LanguageInterpreter
        | Security
        | Sanitation
        | Maintenance
        | MedicalEquipmentDelivery
        | PatientTransport
        | AudioVisualRequest
        | null;
}

export function ConfirmDialog({
    open,
    onConfirm,
    onCancel,
    selectedInterpreter,
}: ConfirmDialogProps) {
    const navigate = useNavigate();
    const [languageInterpreter, setLanguageInterpreter] = useState<LanguageInterpreter[]>([]);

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

    const renderDetails = () => {
        if (!selectedInterpreter) return <div>No data available</div>;

        // Define the union type for the parameter
        type RequestUnion =
            | LanguageInterpreter
            | Security
            | Sanitation
            | Maintenance
            | MedicalEquipmentDelivery
            | PatientTransport
            | AudioVisualRequest;

        const isLanguage = (req: RequestUnion): req is LanguageInterpreter => 'language' in req;
        const isSecurity = (req: RequestUnion): req is Security => 'needMHP' in req;
        const isSanitation = (req: RequestUnion): req is Sanitation => 'sanitationType' in req;
        const isMaintenance = (req: RequestUnion): req is Maintenance => 'reason' in req;
        const isEquipment = (req: RequestUnion): req is MedicalEquipmentDelivery =>
            'equipment' in req;
        const isTransport = (req: RequestUnion): req is PatientTransport =>
            'patientTransport' in req;
        const isAudioVisual = (req: RequestUnion): req is AudioVisualRequest =>
            'audiovisual' in req;

        return (
            <div className="space-y-2">
                <div>{`Room: ${selectedInterpreter.serviceReq.roomNum}`}</div>
                <div>{`Priority: ${selectedInterpreter.serviceReq.priority}`}</div>
                <div>{`Status: ${selectedInterpreter.serviceReq.status}`}</div>
                <div>{`Department: ${selectedInterpreter.serviceReq.department}`}</div>
                <div>{`Hospital: ${selectedInterpreter.serviceReq.hospital}`}</div>
                <div>{`Request Time: ${selectedInterpreter.serviceReq.requestTime.toString() ?? ''}`}</div>
                <div>{`Assignee: ${selectedInterpreter.serviceReq.assigneeID ?? ''}`}</div>
                <div>{`Comments: ${selectedInterpreter.serviceReq.comments ?? ''}`}</div>

                {isLanguage(selectedInterpreter) && (
                    <>
                        <div>{`Patient: ${selectedInterpreter.patient}`}</div>
                        <div>{`Language: ${selectedInterpreter.language}`}</div>
                    </>
                )}

                {isSecurity(selectedInterpreter) && (
                    <>
                        <div>{`Mental Health Professional Needed: ${selectedInterpreter.needMHP ? 'Yes' : 'No'}`}</div>
                        <div>{`Assistance Needed: ${selectedInterpreter.asstNeeded}`}</div>
                    </>
                )}

                {isSanitation(selectedInterpreter) && (
                    <>
                        <div>{`Sanitation Type: ${selectedInterpreter.sanitationType}`}</div>
                        <div>{`Description: ${selectedInterpreter.description}`}</div>
                    </>
                )}

                {isMaintenance(selectedInterpreter) && (
                    <>
                        <div>{`Reason: ${selectedInterpreter.reason}`}</div>
                        <div>{`Category: ${selectedInterpreter.category}`}</div>
                    </>
                )}

                {isEquipment(selectedInterpreter) && (
                    <>
                        <div>{`Equipment: ${selectedInterpreter.equipment}`}</div>
                        <div>{`Quantity: ${selectedInterpreter.quantity}`}</div>
                    </>
                )}

                {isTransport(selectedInterpreter) && (
                    <>
                        <div>{`Patient: ${selectedInterpreter.patient}`}</div>
                        <div>{`Vehicle: ${selectedInterpreter.vehicle}`}</div>
                    </>
                )}

                {isAudioVisual(selectedInterpreter) && (
                    <>
                        <div>{`Type: ${selectedInterpreter.type}`}</div>
                    </>
                )}
            </div>
        );
    };

    return (
        <AlertDialog open={open} onOpenChange={(state) => !state && onCancel()}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Submission Confirmation</AlertDialogTitle>
                    <AlertDialogDescription>{renderDetails()}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={() => {
                            onConfirm();
                            navigate('/service-request-table');
                        }}
                    >
                        Submit
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export default ConfirmDialog;
