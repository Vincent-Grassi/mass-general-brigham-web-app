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


    await prismaClient.directory.createMany({
        data: [
            {id: 2001, physicianGroup:'test1,\ntest4', services:'test1s', floor:'0',roomNumber:'0',telephone:'test1',address:'123 Main St, Boston MA'},
            {id: 2002, physicianGroup:'test2', services:'test2s', floor:'1',roomNumber:'999',telephone:'test2number',address:'8 West Rd, Worcester MA'}

        ], skipDuplicates: true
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
