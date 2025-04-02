import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response) => {
    const employees = await PrismaClient.employee.findMany();
    console.log(employees);
    if (employees == null) {
        console.log('No employees found');
        res.sendStatus(404);
    } else {
        res.send(employees);
    }
});

export default router;
