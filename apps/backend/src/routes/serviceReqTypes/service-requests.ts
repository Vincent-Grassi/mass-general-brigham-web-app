import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../../bin/prisma-client.ts';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.get('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const requests = await PrismaClient.serviceRequest.findMany();
        if (!requests.length) {
            res.sendStatus(204);
            return;
        }
        res.json(requests);
    } catch (error) {
        console.error('Error fetching service requests:', error);
        res.sendStatus(500);
    }
});

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
    const id = parseInt(req.params.id, 10);
    try {
        const request = await PrismaClient.serviceRequest.findUnique({
            where: { id },
        });
        if (!request) {
            res.status(404);
            return;
        }
        res.status(200).json(request);
    } catch (error) {
        console.error(`Error fetching service request ${id}:`, error);
        res.sendStatus(500);
    }
});

router.post('/', async (req: Request, res: Response): Promise<void> => {
    const payload: Prisma.ServiceRequestCreateInput = req.body;
    try {
        const created = await PrismaClient.serviceRequest.create({ data: payload });
        res.status(201).json(created);
    } catch (error: any) {
        console.error('Error creating service request:', error);
        res.sendStatus(400);
    }
});

router.put('/:id', async (req: Request, res: Response): Promise<void> => {
    const id = parseInt(req.params.id, 10);
    const payload: Prisma.ServiceRequestUpdateInput = req.body;
    try {
        const updated = await PrismaClient.serviceRequest.update({
            where: { id },
            data: payload,
        });
        res.json(updated);
    } catch (error: any) {
        console.error(`Error updating service request ${id}:`, error);
        res.sendStatus(400);
    }
});

router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
    try {
        const requestID = parseInt(req.params.id, 10);
        const deletedRecord = await PrismaClient.serviceRequest.delete({
            where: { id: requestID },
        });
        res.status(200).json({ message: 'Record deleted successfully', data: deletedRecord });
    } catch (error: any) {
        console.log('Error deleting record:', error);
        res.sendStatus(400);
        return;
    }
});

export default router;
