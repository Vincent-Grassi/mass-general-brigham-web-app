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
    const requests = await PrismaClient.serviceReq.findMany();

    console.log(requests);
    res.json(requests);
    // If the score doesn't exist
    if (requests == null) {
        // Log that (it's a problem)
        console.error('No langInters found in database!');
        res.sendStatus(204); // Send HTTP code 204 (no data)
    } else {
        // Otherwise, send the score
        res.send(requests);
    }
});

// router.post('/', async function (req: Request, res: Response) {
//     {
//         const langInters: Prisma.ServiceRequestCreateInput = req.body;
//         try {
//             console.log('await step');
//             console.log(req.body);
//             await PrismaClient.serviceRequest.create({
//                 data: langInters,
//             });
//             console.log('saved form');
//         } catch (err) {
//             console.log('failed to save form', err);
//             res.sendStatus(400);
//             return;
//         }
//
//         res.sendStatus(200);
//     }
// });

router.post('/', async function (req: Request, res: Response) {
    const { employeeID, roomNum, requestTime, patient, language } = req.body;

    try {
        const createdRecord = await PrismaClient.serviceReq.create({
            data: {
                employeeID,
                roomNum,
                requestTime,
                LanguageInterpreter: {
                    create: {
                        patient,
                        language,
                    },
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
