import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import {Employee} from "@/components/backend/serviceReqsTypes.ts";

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

    return (
        <AlertDialog open={open} onOpenChange={(state) => !state && onCancel()}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Submission Confirmation</AlertDialogTitle>
                    <AlertDialogDescription>
                        {selectedInterpreter ? (
                            <div>
                                <div>{`Patient: ${selectedInterpreter.roomNum}`}</div>
                                <div>{`Room: ${selectedInterpreter.roomNum}`}</div>
                                <div>{`Language: ${selectedInterpreter.roomNum}`}</div>
                                <div>{`Request Time: ${selectedInterpreter.requestTime ?? ''}`}</div>
                            </div>
                        ) : (
                            <div>No data available</div>
                        )}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => navigate('/service-request-table')}>
                        Submit
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export default ConfirmDialog;
