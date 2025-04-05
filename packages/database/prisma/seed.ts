import { PrismaClient } from 'database';

const prismaClient = new PrismaClient();

async function main(){
    await prismaClient.employee.createMany({
        data: [
            {id: '1000001', firstName: 'John', lastName: 'Doe', department: 'Department', language: 'Language'},
            {id: '1000002', firstName: 'John', lastName: 'Doe', department: 'Department', language: 'Language'},
            {id: '1000003', firstName: 'John', lastName: 'Doe', department: 'Department', language: 'Language'},
            {id: '1000004', firstName: 'John', lastName: 'Doe', department: 'Department', language: 'Language'},
            {id: '1000005', firstName: 'John', lastName: 'Doe', department: 'Department', language: 'Language'},
            ], skipDuplicates: true
    });

    await prismaClient.serviceRequest.createMany({
        data: [
            {id: 2001, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000001'},
            {id: 2002, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000002'},
            {id: 2003, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000003'},
            {id: 2004, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000004'},
            {id: 2005, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000005'},
            {id: 2006, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000001'},
            {id: 2007, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000001'},
            {id: 2008, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null},
            {id: 2008, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null},
            {id: 2009, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null},
            {id: 2010, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null},
            {id: 2011, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null}

        ], skipDuplicates: true
    });
        // Seed the base ServiceRequest table using createMany
        await prismaClient.serviceRequest.createMany({
            data: [
                { id: 2001, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001' },
                { id: 2002, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002' },
                { id: 2003, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000003' },
                { id: 2004, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000004' },
                { id: 2005, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000005' },
                { id: 2006, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001' },
                { id: 2007, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001' },
                { id: 2008, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: null },
                { id: 2009, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: null },
                { id: 2010, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: null },
                { id: 2011, roomNum: 201, language: 'Language', requestTime: new Date('2025-04-02T04:00:00'), employeeID: null }
            ],
            skipDuplicates: true,
        });

    await prismaClient.serviceReq.createMany({
        data: [
            { id: 2001, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001' },
            { id: 2002, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002' },
        ],
        skipDuplicates: true,
    });

        // Seed AudioVisualRequest records (one-to-one via same id)
        await prismaClient.audioVisualRequest.createMany({
            data: [
                { id: 2001, type: 'Projector Setup' }
                // Add more records if needed, ensuring the id matches a serviceRequest id
            ],
            skipDuplicates: true,
        });

        // Seed PatientTransport records
        await prismaClient.patientTransport.createMany({
            data: [
                { id: 2002, patient: 'John Doe', building: 'East Wing', vehicle: 'Ambulance 1' }
            ],
            skipDuplicates: true,
        });

        // Seed MedicalEquipmentDelivery records
        await prismaClient.medicalEquipmentDelivery.createMany({
            data: [
                { id: 2001, equipment: 'X-Ray Machine', quantity: 1, roomNum: 201 }
            ],
            skipDuplicates: true,
        });

        // Seed Maintenance records
        await prismaClient.maintenance.createMany({
            data: [
                { id: 2002, reason: 'Air conditioning repair' }
            ],
            skipDuplicates: true,
        });

        // Seed Sanitation records
        await prismaClient.sanitation.createMany({
            data: [
                { id: 2001, reason: 'Spill cleanup' }
            ],
            skipDuplicates: true,
        });

        // Seed Security records
        await prismaClient.security.createMany({
            data: [
                { id: 2002, reason: 'Unauthorized access' }
            ],
            skipDuplicates: true,
        });

        // Seed LanguageInterpreter records
        await prismaClient.languageInterpreter.createMany({
            data: [
                { id: 2001, patient: 'Jane Smith', language: 'Spanish' }
            ],
            skipDuplicates: true,
        });

    console.log("seed done");
}

main()
    .then(async () => {
        await prismaClient.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prismaClient.$disconnect()
        console.log(e)
    })
