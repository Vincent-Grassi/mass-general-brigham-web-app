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

    await prismaClient.serviceReq.createMany({
        data: [
            { id: 2001, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency' },
            { id: 2002, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002',  comments: 'Interpreter is not trilingual', status: 'Unassigned', priority: 'Low'},
            { id: 2003, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002',  comments: 'Interpreter is not trilingual', status: 'Done', priority: 'Medium'},
            { id: 2004, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002',  comments: 'Interpreter is not trilingual', status: 'Working', priority: 'High'},
        ],
        skipDuplicates: true,
    });
    //
    // // Seed AudioVisualRequest records (one-to-one via same id)
    // await prismaClient.audioVisualRequest.createMany({
    //     data: [
    //         { id: 2001, type: 'Projector Setup' }
    //         // Add more records if needed, ensuring the id matches a serviceRequest id
    //     ],
    //     skipDuplicates: true,
    // });
    //
    // // Seed PatientTransport records
    // await prismaClient.patientTransport.createMany({
    //     data: [
    //         { id: 2002, patient: 'John Doe', building: 'East Wing', vehicle: 'Ambulance 1' }
    //     ],
    //     skipDuplicates: true,
    // });
    //
    // // Seed MedicalEquipmentDelivery records
    // await prismaClient.medicalEquipmentDelivery.createMany({
    //     data: [
    //         { id: 2001, equipment: 'X-Ray Machine', quantity: 1, roomNum: 201 }
    //     ],
    //     skipDuplicates: true,
    // });
    //
    // // Seed Maintenance records
    // await prismaClient.maintenance.createMany({
    //     data: [
    //         { id: 2002, reason: 'Air conditioning repair' }
    //     ],
    //     skipDuplicates: true,
    // });
    //
    // // Seed Sanitation records
    // await prismaClient.sanitation.createMany({
    //     data: [
    //         { id: 2001, reason: 'Spill cleanup' }
    //     ],
    //     skipDuplicates: true,
    // });
    //
    // // Seed Security records
    // await prismaClient.security.createMany({
    //     data: [
    //         { id: 2002, reason: 'Unauthorized access' }
    //     ],
    //     skipDuplicates: true,
    // });
    //
    // // Seed LanguageInterpreter records
    await prismaClient.languageInterpreter.createMany({
        data: [
            { id: 2001, patient: 'Jane Smith', language: 'Spanish' }
        ],
        skipDuplicates: true,
    });
    await prismaClient.directory.createMany({
        data: [
            {
                physicianGroup: 'Allergy and Clinical Immunology',
                services: 'Allergy, (environmental, food, medication, and\n' +
                    'venoms), asthma, anaphylaxis, angioedema,\n' +
                    'sinusitis, and immunodeficiency',
                floor: '3rd floor\n5th floor',
                roomNumber: '301\n540',
                telephone: '617-732-9850',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Backup Child Care Center',
                services: 'Backup childcare for employees ',
                floor: '2nd floor',
                roomNumber: '210',
                telephone: '617-732-9543',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Brigham Dermatology Associates',
                services: 'Medical and surgical dermatology ',
                floor: '3rd floor',
                roomNumber: '317',
                telephone: '617-732-9080',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Brigham Obstetrics and Gynecology Group',
                services: 'Gynecology,obstetrics',
                floor: '5th floor',
                roomNumber: '575',
                telephone: '617-732-9100',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Brigham Physicians Group',
                services: 'Adult primary care ',
                floor: '4th floor\n5th floor',
                roomNumber: '428\n530',
                telephone: '617-732-9900',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Brigham Psychiatric Specialties',
                services: 'Psychiatry, psychology, social work',
                floor: '3rd floor',
                roomNumber: '303',
                telephone: '617-732-9811',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Center for Pain Medicine',
                services: 'Multidisciplinary pain management ',
                floor: '3rd floor',
                roomNumber: '320',
                telephone: '617-732-9060',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Crohns and Colitis Center',
                services: 'Crohns disease, inflammatory bowel disease,\n' +
                    'infusion services, microscopic colitis,\n' +
                    'pulmonary, rheumatology, ulcerative colitis ',
                floor: '2nd floor',
                roomNumber: '201',
                telephone: '617-732-6389',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Endoscopy Center',
                services: 'Bacterial overgrowth breath test, colonoscopy, H. Pylori breath test, lactose malabsorption breath test, upper endoscopy ',
                floor: '2nd floor',
                roomNumber: '202',
                telephone: '617-732-7426',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Center for Women’s Health',
                services: 'Cardiology, dermatology (cosmetic, medical,\n' +
                    'and surgical), endocrinology, gastroenterology,\n' +
                    'gynecology, hematology, infectious diseases,\n' +
                    'mental health (social work), general neurology,\n' +
                    'nutrition, primary care, pulmonary, renal,\n' +
                    'rheumatology, sleep medicine, Women’s Health\n' +
                    '(Menopause and Midlife Clinic, Obstetric Internal\n' +
                    'Medicine) ',
                floor: '4th floor',
                roomNumber: '402',
                telephone: '617-732-9300',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Laboratory',
                services: 'Blood work, lab services ',
                floor: '1st floor',
                roomNumber: '100',
                telephone: '617-732-9841',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Multi-Speciality Clinic',
                services: 'Orthopedic surgery, Vascular surgery, Contact\n' +
                    'Dermatitis and Occupational Dermatology\n' +
                    'Program, Pain Medicine and Travel Medicine ',
                floor: '1st floor',
                roomNumber: '130',
                telephone: '617-732-9500',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Clinical Center for Integrative Health',
                services: 'Acupuncture, health coaching, chiropractic,\n' +
                    'craniosacral therapy, integrative medicine, structual massage & movement therapies,\n' +
                    'neurology(movement disorders and headache), echocardiography, and pulmonary ',
                floor: '4th floor',
                roomNumber: '422',
                telephone: '617-732-9700',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Patient Financial Services',
                services: 'Patient financial counseling ',
                floor: '2nd floor',
                roomNumber: '204B',
                telephone: '617-732-9677',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Pharmacy',
                services: 'Outpatient pharmacy services ',
                floor: '3rd floor',
                roomNumber: '317',
                telephone: '617-732-9040',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Radiology',
                services: 'Bone density, Breast imaging/\n' +
                    'Mammography, ultrasound, X-Ray ',
                floor: '5th floor',
                roomNumber: '560',
                telephone: '617-732-9801',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Radiology, MRI/CT scan',
                services: 'CT scan, MRI, X-Ray',
                floor: '1st floor',
                roomNumber: '102B',
                telephone: '617-732-9821',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Rehabilitation Services',
                services: 'Orthopedic, sports, neurologic and vestibular\n' +
                    'Physical Therapy, Men’s and Women’s pelvic\n' +
                    'floor Physical Therapy. Hand/Occupational\n' +
                    'Therapy, Speech Language Pathology ',
                floor: '2nd floor',
                roomNumber: '200',
                telephone: '617-732-9525',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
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
