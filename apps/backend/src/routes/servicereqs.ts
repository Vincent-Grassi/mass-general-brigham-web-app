import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.get('/', async function (req: Request, res: Response) {
    // Fetch the latest score from database
    const requests = await PrismaClient.serviceReq.findMany({
        include: {
            assignee: true,
            creator: true,
            languageInterpreter: true,
            security: true,
            sanitation: true,
            maintenance: true,
            medicalEquipmentDelivery: true,
            patientTransport: true,
            audioVisualRequest: true,
        },
    });

    console.log(requests);
    // If the score doesn't exist
    if (requests == null) {
        // Log that (it's a problem)
        console.error('No langInters found in database!');
        res.sendStatus(204); // Send HTTP code 204 (no data)
    } else {
        // Otherwise, send the score
        res.json(requests);
    }
});

router.post('/', async function (req: Request, res: Response) {
    {
        const langInters: Prisma.ServiceReqCreateInput = req.body;
        try {
            console.log('await step');
            console.log(req.body);
            await PrismaClient.serviceReq.create({
                data: langInters,
            });
            console.log('saved form');
        } catch (error) {
            console.log('failed to save form', error);
            res.sendStatus(400);
            return;
        }

        res.sendStatus(200);
    }
});

router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const requestID = parseInt(req.params.id, 10);
        const deletedRecord = await PrismaClient.serviceReq.delete({
            where: { id: requestID },
        });
        res.status(200).json({ message: 'Record deleted successfully', data: deletedRecord });
    } catch (error: any) {
        console.log('Error deleting record:', error);
        res.sendStatus(400);
        return;
    }
});

router.put('/:id', async (req: Request, res: Response) => {
    try {
        const requestID = parseInt(req.params.id, 10);
        const {
            status,
            priority,
            department,
            hospital,
            roomNum,
            requestTime,
            languageInterpreter,
            maintenance,
            security,
            sanitation,
            equipment,
            transport,
            audioVisualRequest,
            comments,
        } = req.body;
        const data: any = {
            roomNum,
            status,
            priority,
            comments,
            requestTime,
        };

        if (languageInterpreter) {
            data.languageInterpreter = {
                update: {
                    language: languageInterpreter.language,
                    patient: languageInterpreter.patient,
                },
            };
        }

        if (sanitation) {
            data.sanitation = {
                update: {
                    sanitationType: sanitation.sanitationType,
                    description: sanitation.description,
                },
            };
        }

        if (maintenance) {
            data.maintenance = {
                update: {
                    category: maintenance.category,
                    reason: maintenance.reason,
                },
            };
        }

        if (security) {
            data.security = {
                update: {
                    needMHP: security.needMHP,
                    asstNeeded: security.asstNeeded,
                },
            };
        }
        if (transport) {
            data.transport = {
                update: {
                    patient: transport.patient,
                    vehicle: transport.vehicle,
                },
            };
        }
        if (equipment) {
            data.equipment = {
                update: {
                    equipment: equipment.equipment,
                    quantity: equipment.quantity,
                },
            };
        }

        if (audioVisualRequest) {
            data.audioVisualRequest = {
                update: {
                    type: audioVisualRequest.type,
                },
            };
        }

        const updatedRecord = await PrismaClient.serviceReq.update({
            where: {
                id: requestID,
            },
            data,
        });

        res.status(200).json({
            message: 'Record updated successfully',
            data: updatedRecord,
        });
    } catch (error: any) {
        console.error('Error saving edited record:', error);
        res.status(400).json({
            message: 'Failed to update the record. Please try again.',
            error: error.message,
        });
    }
});

export default router;
