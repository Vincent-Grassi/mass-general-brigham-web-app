import { PrismaClient } from 'database';

const prismaClient = new PrismaClient();

async function main() {
    await prismaClient.employee.createMany({
        data: [
            {
                id: '1000001',
                firstName: 'John',
                lastName: 'Doe',
                department: 'Department',
                language: 'Language',
            },
            {
                id: '1000002',
                firstName: 'John',
                lastName: 'Doe',
                department: 'Department',
                language: 'Language',
            },
            {
                id: '1000003',
                firstName: 'John',
                lastName: 'Doe',
                department: 'Department',
                language: 'Language',
            },
            {
                id: '1000004',
                firstName: 'John',
                lastName: 'Doe',
                department: 'Department',
                language: 'Language',
            },
            {
                id: '1000005',
                firstName: 'John',
                lastName: 'Doe',
                department: 'Department',
                language: 'Language',
            },
        ],
        skipDuplicates: true,
    });

    // await prismaClient.serviceRequest.createMany({
    //     data: [
    //         {id: 2001, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000001'},
    //         {id: 2002, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000002'},
    //         {id: 2003, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000003'},
    //         {id: 2004, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000004'},
    //         {id: 2005, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000005'},
    //         {id: 2006, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000001'},
    //         {id: 2007, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: '1000001'},
    //         {id: 2008, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null},
    //         {id: 2008, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null},
    //         {id: 2009, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null},
    //         {id: 2010, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null},
    //         {id: 2011, roomNum:201, language:'Language', requestTime: new Date('2025-04-02T04:00:00'),employeeID: null}
    //
    //     ], skipDuplicates: true
    // });

    await prismaClient.directory.createMany({
        data: [
            {
                physicianGroup: 'Cardiology Associates',
                services: 'Cardiology, EKG, Stress Testing',
                floor: '3',
                roomNumber: '301',
                telephone: '617-555-0101',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Orthopedic Specialists',
                services: 'Orthopedics, Physical Therapy',
                floor: '2',
                roomNumber: '204',
                telephone: '617-555-0102',
                address: '75 Francis St, Boston, MA',
                hospital: 'main',
            },
            {
                physicianGroup: 'Dermatology Clinic',
                services: 'Skin care, Dermatologic surgery',
                floor: '1',
                roomNumber: '120',
                telephone: '617-555-0103',
                address: '850 Boylston St, Chestnut Hill, MA 02467',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Sports Medicine',
                services: 'Sports Injuries, Rehab, Physicals',
                floor: '4',
                roomNumber: '410',
                telephone: '508-555-0104',
                address: '1 Patriot Pl, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Family Medicine',
                services: 'Primary care, Pediatrics',
                floor: '2',
                roomNumber: '215',
                telephone: '617-555-0105',
                address: '75 Francis St, Boston, MA',
                hospital: 'main',
            },
        ],
        skipDuplicates: true,
    });

    console.log('seed done');
}

main()
    .then(async () => {
        await prismaClient.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prismaClient.$disconnect();
        console.log(e);
    });
