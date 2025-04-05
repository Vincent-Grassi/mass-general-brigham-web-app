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

router.get('/id', async (req: Request, res: Response) => {
    try {
        const id = req.query.employeeID as string;
        const employee = await PrismaClient.employee.findUnique({ where: { id: id } });
        console.log(employee);
        res.send(employee);
    } catch (error) {
        res.send(null);
    }
});

export default router;
