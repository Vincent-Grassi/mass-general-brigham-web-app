import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';
import fs from 'fs';
import path from 'path';
import multer from 'multer';

interface MulterRequest extends Request {
    file: Express.Multer.File; // Type for the uploaded file
}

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

        let csv = 'Physician Group,Services,Floor,Room Number,Telephone\n';
        directory.forEach((row) => {
            csv += `${wrapCSV(row.physicianGroup)},${wrapCSV(row.services)},${wrapCSV(row.floor)},${wrapCSV(row.roomNumber)},${wrapCSV(row.telephone)}\n`;
        });

        res.header('Content-Type', 'text/csv');
        res.attachment('Chestnut Hill Directory.csv');
        res.send(csv);
    } catch (err) {
        console.log('Error exporting CSV:', err);
        res.sendStatus(500);
    }
});

//Check if uploads directory exits
const uploadDirectory = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory);
}

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, uploadDirectory);
    },
    filename: (req, file, callback) => {
        callback(null, `${Date.now()}_${file.originalname}`);
    },
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, callback) => {
        const fileType = /csv/;
        const extensionName = fileType.test(path.extname(file.originalname).toLowerCase());
        const mimeType = fileType.test(file.mimetype);

        if (extensionName && mimeType) {
            return callback(null, true);
        } else {
            callback(new Error('Only CSV files are allowed'));
        }
    },
    limits: { fileSize: 3 * 1024 * 1024 }, //3 MB allowed max, is a directory really that big????
});

router.post(
    '/import',
    upload.single('file'),
    async (req: Request, res: Response): Promise<void> => {
        if (!req.file) {
            res.status(400).send('No file uploaded.');
            return;
        }

        const filePath = path.join(uploadDirectory, req.file.filename);
        const dataCSV: any[] = [];

        const prismaTransaction = PrismaClient.$transaction;

        try {
            // Start a transaction to clear old data and import new data
            await prismaTransaction(async (prisma) => {
                // Clear existing records in the directory before importing the new file
                await prisma.directory.deleteMany({});

                const content = fs.readFileSync(filePath, 'utf-8');
                const rows = content.split('\n');

                const dataRows = rows.slice(1); // Skip header row

                dataRows.forEach((row) => {
                    const columns = row.split(','); // Split each row into columns

                    // Handle fields with quotes and trim spaces
                    const cleanedColumns = columns.map((col) => {
                        if (col.startsWith('"') && col.endsWith('"')) {
                            return col.slice(1, -1); // Remove surrounding quotes
                        }
                        return col.trim(); // Trim spaces
                    });

                    if (cleanedColumns.length > 1) {
                        // Ensure valid data
                        dataCSV.push(cleanedColumns); // Add parsed data to the array
                    }
                });

                // Sort the rows alphabetically by physicianGroup
                dataCSV.sort((a, b) => a[0].toLowerCase().localeCompare(b[0].toLowerCase()));

                // Insert the new data into the database
                for (const row of dataCSV) {
                    const [physicianGroup, services, floor, roomNumber, telephone] = row;

                    await prisma.directory.create({
                        data: {
                            physicianGroup,
                            services,
                            floor,
                            roomNumber,
                            telephone,
                        },
                    });
                }
            });

            res.status(200).send('File imported successfully');

        } catch (err) {
            console.error('Error importing file:', err);
            res.status(500).send('Error importing CSV file');
        }
    }
);

