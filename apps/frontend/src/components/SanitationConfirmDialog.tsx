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

interface ConfirmDialogProps {
    open: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    data: SanitationRequest | null;
}

export function SanitationConfirmDialog({
                                  open,
                                  onConfirm,
                                  onCancel,
                                  data,
                              }: ConfirmDialogProps) {
    const navigate = useNavigate();
    const [languageInterpreter, setLanguageInterpreter] = useState<SanitationRequest[]>([]);

    /*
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

     */

    return (
        <AlertDialog open={open} onOpenChange={(state) => !state && onCancel()}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Submission Confirmation</AlertDialogTitle>
                    <AlertDialogDescription>
                        {data ? (
                            <div>
                                <div>{`Sanitation Type: ${data.sanitationType}`}</div>
                                <div>{`Room: ${data.roomNum}`}</div>
                                <div>{`Priority: ${data.priority}`}</div>
                                <div>{`Request Time: ${data.requestTime ?? ''}`}</div>
                            </div>
                        ) : (
                            <div>No data available</div>
                        )}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => navigate('/submitted-requests')}>
                        Submit
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export default SanitationConfirmDialog;