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
import React from 'react';
import {
    convertExtendedData,
    ServiceRequest,
} from './FormInterfaces';

// Data from the form based into Confirm Dialog to be used to submit a request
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

    const extendedData = convertExtendedData(selectedServiceRequest);

    // Renders the confirmation dialog box with all the data that is filled out and submitted in the service request form
    const renderDetails = () => {
        if (!selectedServiceRequest) return <div>No data available</div>;

        return (
            <div className="space-y-2">
                {/*<div>{`Room: ${selectedServiceRequest.roomNum}`}</div>*/}
                {/*<div>{`Priority: ${selectedServiceRequest.priority}`}</div>*/}
                {/*<div>{`Status: ${selectedServiceRequest.status}`}</div>*/}
                {/*<div>{`Department: ${selectedServiceRequest.department}`}</div>*/}
                {/*<div>{`Hospital: ${selectedServiceRequest.hospital}`}</div>*/}
                {/*<div>{`Request Time: ${selectedServiceRequest.requestTime.toString() ?? ''}`}</div>*/}
                {/*<div>{`Assignee: ${selectedServiceRequest.assigneeID ?? ''}`}</div>*/}
                {Object.entries(extendedData)
                    .filter(([, val]) => val !== "{}" && val !== "" && val != null)
                    .map(([k, val]) => (
                        <div key={k}>{`${k}: ${val}`}</div>
                    ))
                }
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
                            navigate('/service-request-table'); // Navigates to table after submitting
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
