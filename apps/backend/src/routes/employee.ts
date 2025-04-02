import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();


router.get('/', async (req: Request, res: Response) => {
    res.send('Employee');


});

export default router;
