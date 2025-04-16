import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

interface LanguageInterpreter {
    id?: string;
    roomNum: string;
    employeeID?: string;
    requestTime?: string;
    comments?: string;
    priority: string;
    status: string;
    department: string;
    hospital: string;
    patientName: string;
    language: string;
}

interface SecurityRequest {
    id?: string;
    roomNum: string;
    employeeID?: string;
    requestTime?: string;
    comments?: string;
    priority: string;
    status: string;
    department: string;
    hospital: string;
    needMHP: boolean;
    asstNeeded: string;
}

interface SanitationRequest {
    id?: string;
    roomNum: string;
    employeeID?: string;
    requestTime?: string;
    comments?: string;
    priority: string;
    status: string;
    department: string;
    hospital: string;
    sanitationType: string;
    description: string;
}

interface MaintenanceRequest {
    id?: string;
    roomNum: string;
    employeeID?: string;
    requestTime?: string;
    comments?: string;
    priority: string;
    status: string;
    department: string;
    hospital: string;
    reason: string;
}

interface ConfirmDialogProps {
    open: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    selectedInterpreter: LanguageInterpreter | SecurityRequest | SanitationRequest | MaintenanceRequest | null;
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
        type RequestUnion = LanguageInterpreter | SecurityRequest | SanitationRequest | MaintenanceRequest;

        const isLanguage = (req: RequestUnion): req is LanguageInterpreter => 'language' in req;
        const isSecurity = (req: RequestUnion): req is SecurityRequest => 'needMHP' in req;
        const isSanitation = (req: RequestUnion): req is SanitationRequest => 'sanitationType' in req;
        const isMaintenance = (req: RequestUnion): req is MaintenanceRequest => 'reason' in req;

        return (
            <div className="space-y-2">
                <div>{`Room: ${selectedInterpreter.roomNum}`}</div>
                <div>{`Priority: ${selectedInterpreter.priority}`}</div>
                <div>{`Status: ${selectedInterpreter.status}`}</div>
                <div>{`Department: ${selectedInterpreter.department}`}</div>
                <div>{`Hospital: ${selectedInterpreter.hospital}`}</div>
                <div>{`Request Time: ${selectedInterpreter.requestTime ?? ''}`}</div>
                <div>{`Comments: ${selectedInterpreter.comments ?? ''}`}</div>

                {isLanguage(selectedInterpreter) && (
                    <>
                        <div>{`Patient: ${selectedInterpreter.patientName}`}</div>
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
                    <div>{`Reason: ${selectedInterpreter.reason}`}</div>
                )}
            </div>
        );
    };


    return (
        <AlertDialog open={open} onOpenChange={(state) => !state && onCancel()}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Submission Confirmation</AlertDialogTitle>
                    <AlertDialogDescription>
                        {renderDetails()}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => {
                        onConfirm();
                        navigate('/service-request-table');
                    }}>
                        Submit
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export default ConfirmDialog;

