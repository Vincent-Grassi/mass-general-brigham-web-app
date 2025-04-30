import express, { Router, Request, Response } from 'express';
import PrismaClient from '../../bin/prisma-client.ts';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.get('/', async function (req: Request, res: Response) {
    // Fetch the latest score from database
    const requests = await PrismaClient.medicalEquipmentDelivery.findMany({
        include: {
            serviceReq: {
                select: {
                    roomNum: true,
                    hospital: true,
                    department: true,
                    requestTime: true,
                    employeeID: true,
                    comments: true,
                    status: true,
                    priority: true,
                    creator: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            department: true,
                            // add additional fields if needed
                        },
                    },
                    assignee: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            department: true,
                        },
                    },
                },
            },
        },
    });

    console.log(requests);
    res.json(requests);
    // If the score doesn't exist
    if (requests == null) {
        // Log that (it's a problem)
        console.error('No transport found in database!');
        res.sendStatus(204); // Send HTTP code 204 (no data)
    } else {
        // Otherwise, send the score
        // res.send(requests);
        console.log('Error no requests');
    }
});

router.post('/', async function (req: Request, res: Response) {
    // Expecting req.body to have a nested serviceReq object along with patient and language
    const { serviceReq, equipment, quantity } = req.body;
    // Destructure fields from serviceReq
    const {
        employeeID,
        roomNum,
        requestTime,
        status,
        priority,
        department,
        hospital,
        comments,
        assigneeID,
    } = serviceReq;
    try {
        const createdRecord = await PrismaClient.serviceReq.create({
            data: {
                employeeID,
                roomNum,
                requestTime,
                status,
                priority,
                department,
                hospital,
                comments,
                assigneeID,

                medicalEquipmentDelivery: {
                    create: { equipment, quantity },
                },
            },
        });

        console.log('Saved form:', createdRecord);
        res.status(200).json(createdRecord);
    } catch (err) {
        console.error('Failed to save form', err);
        res.sendStatus(400);
    }
});

export default router;
