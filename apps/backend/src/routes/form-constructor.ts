import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.get('/', async (req: Request, res: Response) => {
    try {
        const constructors = await PrismaClient.formConstructor.findMany();
        res.status(200).json(constructors);
    } catch (error) {
        console.error('Error fetching form constructors:', error);
        res.sendStatus(500);
    }
});

router.get('/:formType', async (req: Request, res: Response) => {
    const { formType } = req.params;
    try {
        const constructor = await PrismaClient.formConstructor.findFirst({
            where: { formType },
        });
        res.json(constructor);
    } catch (error) {
        console.error(`Error fetching formType ${formType}:`, error);
        res.sendStatus(500);
    }
});

router.post('/', async (req: Request, res: Response) => {
    const payload: Prisma.FormConstructorCreateInput = {
        formType: req.body.formType,
        formFields: req.body.formFields,
    };

    try {
        const created = await PrismaClient.formConstructor.create({
            data: payload,
        });
        res.json(created);
    } catch (error: any) {
        console.error('Error creating form constructor:', error);
        if (error.code === 'P2002') {
            res.send({ message: `Form type '${payload.formType}' already exists` });
        } else {
            res.sendStatus(500);
        }
    }
});

export default router;
