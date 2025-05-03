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
    ServiceRequest,
} from './FormInterfaces';

interface ConfirmDialogProps {
    open: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    selectedServiceRequest: ServiceRequest;
}

export function ConfirmDialog({
                                  open,
                                  onConfirm,
                                  onCancel,
                                  selectedServiceRequest,
                              }: ConfirmDialogProps) {
    const navigate = useNavigate();

    const renderDetails = () => {
        if (!selectedServiceRequest) return <div>No data available</div>;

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
        const isTransport = (req: RequestUnion): req is PatientTransport => 'patient' in req;
        const isAudioVisual = (req: RequestUnion): req is AudioVisualRequest => 'type' in req;

        return (
            <div className="space-y-2">
                <div>{`Room: ${selectedServiceRequest.roomNum}`}</div>
                <div>{`Priority: ${selectedServiceRequest.priority}`}</div>
                <div>{`Status: ${selectedServiceRequest.status}`}</div>
                <div>{`Department: ${selectedServiceRequest.department}`}</div>
                <div>{`Hospital: ${selectedServiceRequest.hospital}`}</div>
                <div>{`Request Time: ${selectedServiceRequest.requestTime.toString() ?? ''}`}</div>
                <div>{`Assignee: ${selectedServiceRequest.assigneeID ?? ''}`}</div>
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
