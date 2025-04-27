import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.get('/', async (req: Request, res: Response) => {
    const employees = await PrismaClient.employee.findMany();
    console.log(employees);
    if (employees == null) {
        console.log('No employees found');
        res.sendStatus(404);
    } else {
        res.json(employees);
    }
});

router.get('/findname', async (req: Request, res: Response) => {
    const { firstName, lastName } = req.query;

    try {
        const employee = await PrismaClient.employee.findFirst({
            where: {
                firstName: String(firstName),
                lastName: String(lastName),
            },
        });
        if (!employee) {
            res.status(201).send(employee);
            return;
        }
        res.send(employee);
    } catch (error) {
        console.error('Error fetching employee:', error);
        res.status(404).send(null);
    }
});

router.get('/id', async (req: Request, res: Response) => {
    try {
        const id = req.query.employeeID as string;
        const employee = await PrismaClient.employee.findUnique({ where: { id: id } });
        console.log(employee);
        if (!employee) {
            res.status(201).send(employee);
            return;
        }
        res.status(200).send(employee);
    } catch (error) {
        res.status(404).send(null);
    }
});

export default router;
