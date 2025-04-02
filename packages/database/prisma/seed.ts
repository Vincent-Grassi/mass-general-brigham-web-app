import { PrismaClient } from 'database';

const prismaClient = new PrismaClient();

async function main(){
    await prismaClient.employee.create({
        data: {
            id: '1000001',
            firstName: 'John',
            lastName: 'Doe',
            Department: 'Department',
            Language: 'Language'
        },
    });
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
