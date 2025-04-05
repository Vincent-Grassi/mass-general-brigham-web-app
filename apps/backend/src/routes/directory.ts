import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';
import fs from 'fs';
import path from 'path';

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response) => {
    const directory = await PrismaClient.directory.findMany();
    //console.log(directory);
    if (directory == null) {
        console.log('No directory found');
        res.sendStatus(404);
    } else {
        res.send(directory);
    }
});

router.get('/export', async (req: Request, res: Response) => {
    try {
        const directory = await PrismaClient.directory.findMany();

        //Keep all punctuation ( , or " etc.)
        const wrapCSV = (value: string) => {
            return `"${value.replace(/"/g, '""')}"`;
        };

        let csv = 'physicianGroup,services,floorAndSuite,telephone\n';
        directory.forEach((row) => {
            csv += `${wrapCSV(row.physicianGroup)},${wrapCSV(row.services)},${wrapCSV(row.floorAndSuite)},${wrapCSV(row.telephone)}\n`;
        });

        res.header('Content-Type', 'text/csv');
        res.attachment('Chestnut Hill Directory.csv');
        res.send(csv);
    } catch (err) {
        console.log('Error exporting CSV:', err);
        res.sendStatus(500);
    }
});

router.get('/import', async (req: Request, res: Response) => {});

export default router;
