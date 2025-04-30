import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';
import fs from 'fs';
import path from 'path';
import multer from 'multer';

/*
interface MulterRequest extends Request {
    file: Express.Multer.File; //Type of the uploaded file
}

 */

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

router.get('/export/:location', async (req: Request, res: Response) => {
    try {
        const location = req.params.location;

        const directory = await PrismaClient.directory.findMany({
            where: {
                hospital: location, //Filter based on the location
            },
        });

        //Keep all punctuation
        const wrapCSV = (value: string) => {
            return `"${value.replace(/"/g, '""')}"`;
        };

        let csv = 'Physician Group,Services,Floor,Room Number,Telephone,Address,Hospital\n';
        directory.forEach((row) => {
            csv += `${wrapCSV(row.physicianGroup)},${wrapCSV(row.services)},${wrapCSV(row.floor)},${wrapCSV(row.roomNumber)},${wrapCSV(row.telephone)},${wrapCSV(row.address)},${wrapCSV(row.hospital)}\n`;
        });

        const attachmentName = `${location.charAt(0).toUpperCase() + location.slice(1)}_Directory.csv`;

        res.header('Content-Type', 'text/csv');
        res.attachment(attachmentName);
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

function parseCSV(content: string): string[][] {
    const rows: string[][] = [];
    let currentRow: string[] = [];
    let currentField = '';
    let insideQuotes = false;
    let i = 0;

    while (i < content.length) {
        const char = content[i];
        const nextChar = content[i + 1];

        if (char === '"') {
            if (insideQuotes && nextChar === '"') {
                // Escaped quote
                currentField += '"';
                i++; // skip next quote
            } else {
                // Toggle quote mode
                insideQuotes = !insideQuotes;
            }
        } else if (char === ',' && !insideQuotes) {
            // End of field
            currentRow.push(currentField);
            currentField = '';
        } else if ((char === '\n' || char === '\r') && !insideQuotes) {
            // End of row
            if (char === '\r' && nextChar === '\n') i++; // handle Windows \r\n
            currentRow.push(currentField);
            rows.push(currentRow);
            currentField = '';
            currentRow = [];
        } else {
            currentField += char;
        }

        i++;
    }

    // Push the last row if it exists
    if (currentField || currentRow.length > 0) {
        currentRow.push(currentField);
        rows.push(currentRow);
    }

    return rows;
}

/*
 */
router.post(
    '/import/:location',
    upload.single('file'),
    async (req: Request, res: Response): Promise<void> => {
        if (!req.file) {
            res.status(400).send('No file uploaded.');
            return;
        }

        const filePath = path.join(uploadDirectory, req.file.filename);
        const location = req.params.location.toLowerCase(); // Ensure location is in lowercase for consistency

        try {
            const content = fs.readFileSync(filePath, 'utf-8');
            const allRows = parseCSV(content);

            if (allRows.length < 2) {
                res.status(400).send('CSV file is empty or missing data.');
                return;
            }

            //Remove header row
            const dataRows = allRows.slice(1);

            //Sort alphabetically by physicianGroup
            dataRows.sort((a, b) => a[0].toLowerCase().localeCompare(b[0].toLowerCase()));

            //Check if hospital name in each row matches the expected hospital
            for (const row of dataRows) {
                const hospital = row[6].toLowerCase(); //Assuming hospital is in index 6

                if (hospital !== location) {
                    res.status(400).send(
                        `Hospital name mismatch in CSV file: expected ${location}, found ${hospital}`
                    );
                    return;
                }
            }

            //If all rows are valid, delete only the records for the selected hospital
            await PrismaClient.directory.deleteMany({
                where: {
                    hospital: location,
                },
            });

            //Import the new data for the selected hospital
            for (const row of dataRows) {
                const [physicianGroup, services, floor, roomNumber, telephone, address, hospital] =
                    row;

                await PrismaClient.directory.create({
                    data: {
                        physicianGroup,
                        services,
                        floor,
                        roomNumber,
                        telephone,
                        address,
                        hospital,
                    },
                });
            }

            res.status(200).send('File imported successfully');
        } catch (err) {
            console.error('Error importing file:', err);
            res.status(500).send('Error importing CSV file');
        }
    }
);

router.get('/details/:location/:department', async (req: Request, res: Response) => {
    const location = req.params.location;
    const department = req.params.department;

    try {
        const departmentInfo = await PrismaClient.directory.findFirst({
            where: {
                hospital: location,
                physicianGroup: department,
            },
            select: {
                services: true,
                floor: true,
                telephone: true,
                address: true,
            },
        });
        console.log('Fetched department info:', departmentInfo);

        if (!departmentInfo) {
            res.status(404).json({ error: 'Department not found at this location' });
            return;
        }

        res.json(departmentInfo);
    } catch (error) {
        console.error('Error fetching department info:', error);
        res.status(500).send('Server Error');
    }
});

router.get('/by-location/:location', async (req: Request, res: Response) => {
    const location = req.params.location;

    try {
        const departments = await PrismaClient.directory.findMany({
            where: {
                hospital: location,
            },
            // select: {
            //     physicianGroup: true,
            // },
            distinct: ['physicianGroup'], //Ensure no duplicates
        });

        const deptList = departments.map((entry) => entry.physicianGroup);
        res.json(deptList);
    } catch (error) {
        console.error('Failed to fetch departments:', error);
        res.status(500).send('Server Error');
    }
});

router.get('/by-location-all/:location', async (req: Request, res: Response) => {
    const location = req.params.location;

    try {
        const all = await PrismaClient.directory.findMany({
            where: {
                hospital: location,
            },
            orderBy: { physicianGroup: 'asc' },
            // select: {
            //     id: true,
            //     physicianGroup: true,
            //     roomNumber: true,
            // },
            distinct: ['physicianGroup'],
        });
        // console.log('all', all);
        res.json(all);
    } catch (error) {
        console.error('Failed to fetch departments:', error);
        res.status(500).send('Server Error');
    }
});

// New endpoint to explicitly send JSON for locations
router.get('/locations-json', async (req: Request, res: Response) => {
    try {
        const directory = await PrismaClient.directory.findMany();
        if (!directory) {
            res.status(404).json({ error: 'No directory found' });
            return;
        }
        res.json(directory);
    } catch (err) {
        console.error('Error fetching locations:', err);
        res.status(500).json({ error: 'Server Error' });
    }
});

export default router;
