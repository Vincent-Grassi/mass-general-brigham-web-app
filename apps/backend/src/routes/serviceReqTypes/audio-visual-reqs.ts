import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
// import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async function (req: Request, res: Response) {
    // // Fetch the latest score from database
    // const requests = await PrismaClient.audioVisualRequest.findMany({
    //     include: {
    //         serviceReq: true,
    //     },
    // });
    //
    // console.log(requests);
    // res.json(requests);
    // // If the score doesn't exist
    // if (requests == null) {
    //     // Log that (it's a problem)
    //     console.error('No Audio/Visual Requests found in database!');
    //     res.sendStatus(204); // Send HTTP code 204 (no data)
    // } else {
    //     console.log('Error no requests');
    //     // Otherwise, send the score
    //     // res.send(requests);
    // }
});

export default router;
