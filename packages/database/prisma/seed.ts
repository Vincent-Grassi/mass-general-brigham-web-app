import { PrismaClient } from 'database';
const prismaClient = new PrismaClient();

async function main() {
    await prismaClient.employee.createMany({
        data: [
            {
                id: '1000001',
                firstName: 'Tiffany',
                lastName: 'Francisco',
                department: 'Department',
                language: 'Language',
            },
            {
                id: '1000002',
                firstName: 'Kathy',
                lastName: 'Smith',
                department: 'Department',
                language: 'Language',
            },
            {
                id: '1000003',
                firstName: 'James',
                lastName: 'Davis',
                department: 'Department',
                language: 'Language',
            },
            {
                id: '1000004',
                firstName: 'Johnathon',
                lastName: 'Krisch',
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
            { id: 2001, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Cardiology', hospital: 'Chestnut Hill' },
            { id: 2002, roomNum: 102, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Radiology', hospital: 'Chestnut Hill' },
            { id: 2003, roomNum: 304, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000003', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'ENT', hospital: 'Patriot Place' },
            { id: 2004, roomNum: 509, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000004', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Emergency Room', hospital: 'Patriot Place' },
            { id: 2005, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Cardiology', hospital: 'Chestnut Hill' },
            { id: 2006, roomNum: 102, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Radiology', hospital: 'Chestnut Hill' },
            { id: 2007, roomNum: 304, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000003', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'ENT', hospital: 'Patriot Place' },
            { id: 2008, roomNum: 509, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000004', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Emergency Room', hospital: 'Patriot Place' },
            { id: 2009, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Cardiology', hospital: 'Chestnut Hill' },
            { id: 2010, roomNum: 102, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Radiology', hospital: 'Chestnut Hill' },
            { id: 2011, roomNum: 304, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000003', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'ENT', hospital: 'Patriot Place' },
            { id: 2012, roomNum: 509, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000004', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Emergency Room', hospital: 'Patriot Place' },
            { id: 2013, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Cardiology', hospital: 'Chestnut Hill' },
            { id: 2014, roomNum: 102, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Radiology', hospital: 'Chestnut Hill' },
            { id: 2015, roomNum: 304, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000003', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'ENT', hospital: 'Patriot Place' },
            { id: 2016, roomNum: 509, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000004', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Emergency Room', hospital: 'Patriot Place' },
            { id: 2017, roomNum: 201, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000001', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Cardiology', hospital: 'Chestnut Hill' },
            { id: 2018, roomNum: 102, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000002', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Radiology', hospital: 'Chestnut Hill' },
            { id: 2019, roomNum: 304, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000003', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'ENT', hospital: 'Patriot Place' },
            { id: 2020, roomNum: 509, requestTime: new Date('2025-04-02T04:00:00'), employeeID: '1000004', comments: 'Interpreter is trilingual', status: 'Assigned', priority: 'Emergency', department: 'Emergency Room', hospital: 'Patriot Place' },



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
    // Seed LanguageInterpreter records
    await prismaClient.languageInterpreter.createMany({
        data: [{ id: 2001, patient: 'Jane Smith', language: 'Spanish' }],
        skipDuplicates: true,
    });
    await prismaClient.directory.createMany({
        data: [
            {
                physicianGroup: 'Allergy and Clinical Immunology',
                services:
                    'Allergy, (environmental, food, medication, and\n' +
                    'venoms), asthma, anaphylaxis, angioedema,\n' +
                    'sinusitis, and immunodeficiency',
                floor: '3\n5',
                roomNumber: '301\n540',
                telephone: '617-732-9850',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Backup Child Care Center',
                services: 'Backup childcare for employees ',
                floor: '2',
                roomNumber: '210',
                telephone: '617-732-9543',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Brigham Dermatology Associates',
                services: 'Medical and surgical dermatology ',
                floor: '3',
                roomNumber: '317',
                telephone: '617-732-9080',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Brigham Obstetrics and Gynecology Group',
                services: 'Gynecology,obstetrics',
                floor: '5',
                roomNumber: '575',
                telephone: '617-732-9100',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Brigham Physicians Group',
                services: 'Adult primary care ',
                floor: '4\n5',
                roomNumber: '428\n530',
                telephone: '617-732-9900',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Brigham Psychiatric Specialties',
                services: 'Psychiatry, psychology, social work',
                floor: '3',
                roomNumber: '303',
                telephone: '617-732-9811',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Center for Pain Medicine',
                services: 'Multidisciplinary pain management ',
                floor: '3',
                roomNumber: '320',
                telephone: '617-732-9060',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Crohns and Colitis Center',
                services:
                    'Crohns disease, inflammatory bowel disease,\n' +
                    'infusion services, microscopic colitis,\n' +
                    'pulmonary, rheumatology, ulcerative colitis ',
                floor: '2',
                roomNumber: '201',
                telephone: '617-732-6389',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Endoscopy Center',
                services:
                    'Bacterial overgrowth breath test, colonoscopy, H. Pylori breath test, lactose malabsorption breath test, upper endoscopy ',
                floor: '2',
                roomNumber: '202',
                telephone: '617-732-7426',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Center for Women’s Health',
                services:
                    'Cardiology, dermatology (cosmetic, medical,\n' +
                    'and surgical), endocrinology, gastroenterology,\n' +
                    'gynecology, hematology, infectious diseases,\n' +
                    'mental health (social work), general neurology,\n' +
                    'nutrition, primary care, pulmonary, renal,\n' +
                    'rheumatology, sleep medicine, Women’s Health\n' +
                    '(Menopause and Midlife Clinic, Obstetric Internal\n' +
                    'Medicine) ',
                floor: '4',
                roomNumber: '402',
                telephone: '617-732-9300',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Laboratory',
                services: 'Blood work, lab services ',
                floor: '1',
                roomNumber: '100',
                telephone: '617-732-9841',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Multi-Speciality Clinic',
                services:
                    'Orthopedic surgery, Vascular surgery, Contact\n' +
                    'Dermatitis and Occupational Dermatology\n' +
                    'Program, Pain Medicine and Travel Medicine ',
                floor: '1',
                roomNumber: '130',
                telephone: '617-732-9500',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Clinical Center for Integrative Health',
                services:
                    'Acupuncture, health coaching, chiropractic,\n' +
                    'craniosacral therapy, integrative medicine, structual massage & movement therapies,\n' +
                    'neurology(movement disorders and headache), echocardiography, and pulmonary ',
                floor: '4',
                roomNumber: '422',
                telephone: '617-732-9700',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Patient Financial Services',
                services: 'Patient financial counseling ',
                floor: '2',
                roomNumber: '204B',
                telephone: '617-732-9677',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Pharmacy',
                services: 'Outpatient pharmacy services ',
                floor: '3',
                roomNumber: '317',
                telephone: '617-732-9040',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Radiology',
                services: 'Bone density, Breast imaging/\n' +
                    'Mammography, ultrasound, X-Ray ',
                floor: '5',
                roomNumber: '560',
                telephone: '617-732-9801',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Radiology, MRI/CT scan',
                services: 'CT scan, MRI, X-Ray',
                floor: '1',
                roomNumber: '102B',
                telephone: '617-732-9821',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },
            {
                physicianGroup: 'Rehabilitation Services',
                services:
                    'Orthopedic, sports, neurologic and vestibular\n' +
                    'Physical Therapy, Men’s and Women’s pelvic\n' +
                    'floor Physical Therapy. Hand/Occupational\n' +
                    'Therapy, Speech Language Pathology ',
                floor: '2',
                roomNumber: '200',
                telephone: '617-732-9525',
                address: '850 Boylston St, Chestnut Hill, MA',
                hospital: 'chestnut',
            },

            {
                physicianGroup: 'Nurtrition',
                services: 'Dietitian services',
                floor: '4',
                roomNumber: '',
                telephone: '617-732-6054',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Pain Management',
                services:
                    'Pain Management’s multidisciplinary staff, including experts in anesthesiology,\n' +
                    ' neurology, orthopedics, internal medicine, pharmacy,\n' +
                    ' psychiatry, psychology, nursing, physical therapy,\n' +
                    ' dentistry, acupuncture and massage therapy, collaborate to provide innovative,\n' +
                    ' compassionate, evidence-based assessment and treatment of pain',
                floor: '4',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Physiatry',
                services:
                    'spectrum of non-surgical spine care includes interventional spine procedures,\n' +
                    ' electrodiagnostic medicine consultations and alternative \n' +
                    'therapies such as medical acupuncture',
                floor: '4',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Electromyography',
                services: '',
                floor: '4',
                roomNumber: '',
                telephone: '',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Pulmonary Function Testing',
                services: '',
                floor: '4',
                roomNumber: '',
                telephone: '',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Day Surgery Center',
                services: '',
                floor: '4',
                roomNumber: '',
                telephone: '508-718-4055',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Sports Medicine Center',
                services: '',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Surgical Specialities',
                services:
                    'Audiology, ENT, General and Gastrointestinal Surgery,\n' +
                    'Plastic Surgery, Thoracic Surgery, Vascular Surgery\n' +
                    'Weight Management and Wellness',
                floor: '3',
                roomNumber: '',
                telephone: '',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Orthopaedics',
                services:
                    'Hand and Upper Extremity, Arthoplasty, Pediatric Trauma, \n' +
                    'Physiatry, Podiatry',
                floor: '2',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Rehabilitation Services',
                services: 'Cardiac Rehab, Occupational Therapy, Physical Therapy,\n' + 'Speech',
                floor: '2',
                roomNumber: '220',
                telephone: '508-718-4040',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Blood Draw/Phlebotomy',
                services: 'On-site laboratory testing and essential diagnostic testing',
                floor: '1',
                roomNumber: '',
                telephone: '508-718-4000',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Pharmacy',
                services:
                    'provide exceptional pharmaceutical care through excellence in pharmacy services,\n' +
                    'medication safety, process improvement, education, research, and community service',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Radiology',
                services: 'provides a wide range of diagnostic imaging services',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Cardiovascular Services',
                services: '',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Urology',
                services:
                    'Provides diagnosis, treatment, and management for a wide spectrum of urologic conditions,\n' +
                    ' including urologic cancers, benign urologic diseases,\n' +
                    ' and urologic dysfunction',
                floor: '1',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Urgent Care',
                services:
                    'Provides care for non- life-threatening illness and injury for walk-in patients',
                floor: '1',
                roomNumber: '',
                telephone: '508-718-4400',
                address: '20 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Blood Draw/Phlebotomy',
                services: 'on-site laboratory testing and essential diagnostic testing',
                floor: '4',
                roomNumber: '',
                telephone: '508-718-400',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Community Room',
                services: '',
                floor: '4',
                roomNumber: '',
                telephone: '',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Primary Care',
                services: '',
                floor: '4',
                roomNumber: '',
                telephone: '508-718-4050',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Allergy/Immunology',
                services: '',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Cardiac Arrhythmia',
                services: '',
                floor: '3',
                roomNumber: '',
                telephone: '',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Dermatology',
                services:
                    'full-service dermatologic care – including evaluation, diagnosis,\n' +
                    ' and medical and surgical treatment – for a wide spectrum of skin conditions',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Endocrinology',
                services:
                    'provides the highest quality of clinical care for patients with endocrinological disorders',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Gastroenterology',
                services:
                    'provides a full range of services for adult patients (age 18 and over) with disorders of the gastrointestinal tract,\n' +
                    ' pancreas, biliary tree and liver',
                floor: '3',
                roomNumber: '',
                telephone: '508-718-4010',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Kidney Medicine',
                services:
                    'provides comprehensive evaluation and management services for a wide spectrum of conditions that affect the kidney',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Neurology',
                services:
                    'provides patient-focused, world-class neurological care. A multidisciplinary staff of specialists provides comprehensive consultation,\n' +
                    ' evaluation and management services for a wide spectrum of neurologic complications',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Neurosurgery',
                services:
                    'provide complete management of pre-surgical and post-operative care for neurological conditions',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Ophthalmology',
                services: '',
                floor: '3',
                roomNumber: '',
                telephone: '',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Optometry',
                services: '',
                floor: '3',
                roomNumber: '',
                telephone: '',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Pulmonology',
                services:
                    'provides consultation, diagnosis, and treatment for the entire spectrum of respiratory diseases',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Rheumatology',
                services:
                    'offers diagnostic care, treatment and education for a spectrum of rheumatologic diseases',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Vein Care',
                services:
                    'offer a comprehensive range of treatment options for symptomatic varicose veins',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Vein Care',
                services:
                    'offer a comprehensive range of treatment options for symptomatic varicose veins',
                floor: '3',
                roomNumber: '',
                telephone: '866-378-9164',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Womens Health',
                services: '',
                floor: '3',
                roomNumber: '',
                telephone: '',
                address: '22 Patriot Place, Foxborough, MA',
                hospital: 'patriot',
            },
            {
                physicianGroup: 'Admitting',
                services: '',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Audiology',
                services: 'Provide a comprehensive array of services to diagnose and treat hearing loss and hearing disorders',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Blood Drawing Lab',
                services: '',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Cardiac Rehabilitation',
                services: 'Brigham and Women’s Cardiac Rehabilitation Program is a medical program designed to assist you in making heart healthy lifestyle choices to lower your risk of heart disease and stroke',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Dialysis',
                services: 'The Dialysis Clinic at Brigham and Women’s Faulkner Hospital offers outpatient dialysis options for individuals with chronic kidney disease.',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Emergency Department',
                services: 'Physicians at Brigham and Women’s Faulkner Hospital’s Emergency Department are able to provide compassionate and personalized care to every patient who comes through our doors.',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Endoscopy',
                services: 'The Gregory Endoscopy Centre at Brigham and Women’s Faulkner Hospital offers inpatient and outpatient evaluations and treatments for disorders of the esophagus, stomach, small bowel, colon and the biliary/pancreatic system',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'MRI/CT',
                services: '',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Pre-Admittance Screening',
                services: '',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Pulmonary Lab',
                services: '',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Radiology',
                services: 'Brigham and Women’s Faulkner Hospital’s Radiology Department provides ambulatory and inpatient services including CT, MRI, Ultrasound, Nuclear Medicine, Mammography, Interventional Radiology and Nephrology procedures, and diagnostic x-ray. ',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Special Testing',
                services: '',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },
            {
                physicianGroup: 'Vascular Lab',
                services: '',
                floor: '1',
                roomNumber: '',
                telephone: '',
                address: '1153 Centre St, Jamaica Plain, MA',
                hospital: 'faulkner',
            },

        ],
        skipDuplicates: true,
    });

    //all chestnut nodes
    await prismaClient.nodes.createMany({
        data: [
            {
                id: '1',
                building: 'chestnut',
                longitude: -71.14954124,
                latitude: 42.32612596,
                floor: 1,
                type: 'entrance',
            },
            {
                id: '2',
                building: 'chestnut',
                longitude: -71.14954254,
                latitude: 42.32605464,
                floor: 1,
                type: 'hall',
            },
            {
                id: '3',
                building: 'chestnut',
                longitude: -71.14963936,
                latitude: 42.3260487,
                floor: 1,
                type: 'reception desk',
            },
            {
                id: '4',
                building: 'chestnut',
                longitude: -71.14965523,
                latitude: 42.32602372,
                floor: 1,
                type: 'clinic',
            },
            {
                id: '5',
                building: 'chestnut',
                longitude: -71.14965247,
                latitude: 42.32591774,
                floor: 1,
                type: 'hall',
            },
            {
                id: '6',
                building: 'chestnut',
                longitude: -71.1495371,
                latitude: 42.32593661,
                floor: 1,
                type: 'hall',
            },
            {
                id: '7',
                building: 'chestnut',
                longitude: -71.14953715,
                latitude: 42.32584145,
                floor: 1,
                type: 'hall',
            },
            {
                id: '8',
                building: 'chestnut',
                longitude: -71.1495264,
                latitude: 42.32578594,
                floor: 1,
                type: 'hall',
            },
            {
                id: '9',
                building: 'chestnut',
                longitude: -71.14938672,
                latitude: 42.32584343,
                floor: 1,
                type: 'hall',
            },
            {
                id: '10',
                building: 'chestnut',
                longitude: -71.14937463,
                latitude: 42.32578792,
                floor: 1,
                type: 'hall',
            },
            {
                id: '11',
                building: 'chestnut',
                longitude: -71.14927256,
                latitude: 42.32579387,
                floor: 1,
                type: 'laboratory',
            },
            {
                id: '12',
                building: 'chestnut',
                longitude: -71.1492645,
                latitude: 42.32583451,
                floor: 1,
                type: 'entrance',
            },
            {
                id: '13',
                building: 'chestnut',
                longitude: -71.14920138,
                latitude: 42.32579486,
                floor: 1,
                type: 'hall',
            },
            {
                id: '14',
                building: 'chestnut',
                longitude: -71.1493612,
                latitude: 42.32551433,
                floor: 1,
                type: 'radiology',
            },
            {
                id: '15',
                building: 'chestnut',
                longitude: -71.14959745,
                latitude: 42.32550968,
                floor: 1,
                type: 'hall',
            },
            {
                id: '16',
                building: 'chestnut',
                longitude: -71.14978279,
                latitude: 42.32550175,
                floor: 1,
                type: 'hall',
            },
            {
                id: '17',
                building: 'chestnut',
                longitude: -71.14978279,
                latitude: 42.32557213,
                floor: 1,
                type: 'hall',
            },
            {
                id: '18',
                building: 'chestnut',
                longitude: -71.15014811,
                latitude: 42.32556281,
                floor: 1,
                type: 'hall',
            },
            {
                id: '19',
                building: 'chestnut',
                longitude: -71.15016691,
                latitude: 42.3258364,
                floor: 1,
                type: 'start',
            },
            {
                id: '20',
                building: 'chestnut',
                longitude: -71.149583,
                latitude: 42.32628466,
                floor: 1,
                type: 'street',
            },
            {
                id: '21',
                building: 'chestnut',
                longitude: -71.14957226,
                latitude: 42.3261776,
                floor: 1,
                type: 'parking lot',
            },
            {
                id: '22',
                building: 'chestnut',
                longitude: -71.14930633,
                latitude: 42.32618157,
                floor: 1,
                type: 'street',
            },
            {
                id: '23',
                building: 'chestnut',
                longitude: -71.14902966,
                latitude: 42.3261895,
                floor: 1,
                type: 'street',
            },
            {
                id: '24',
                building: 'chestnut',
                longitude: -71.14906995,
                latitude: 42.32580489,
                floor: 1,
                type: 'street',
            },
            {
                id: '25',
                building: 'chestnut',
                longitude: -71.14916934,
                latitude: 42.32550354,
                floor: 1,
                type: 'street',
            },
            {
                id: '26',
                building: 'chestnut',
                longitude: -71.15028408,
                latitude: 42.32541829,
                floor: 1,
                type: 'street',
            },
            {
                id: '27',
                building: 'chestnut',
                longitude: -71.15026528,
                latitude: 42.32534097,
                floor: 1,
                type: 'street',
            },
            {
                id: '28',
                building: 'chestnut',
                longitude: -71.14977992,
                latitude: 42.32535323,
                floor: 1,
                type: 'parking lot',
            },
            {
                id: '29',
                building: 'chestnut',
                longitude: -71.15035664,
                latitude: 42.32590638,
                floor: 1,
                type: 'street',
            },
            {
                id: '30',
                building: 'chestnut',
                longitude: -71.15032172,
                latitude: 42.3260749,
                floor: 1,
                type: 'street',
            },
            {
                id: '31',
                building: 'chestnut',
                longitude: -71.15031097,
                latitude: 42.32636435,
                floor: 1,
                type: 'street',
            },
            {
                id: '32',
                building: 'chestnut',
                longitude: -71.14998864,
                latitude: 42.32638536,
                floor: 1,
                type: 'street',
            },
            {
                id: '33',
                building: 'chestnut',
                longitude: -71.14996812,
                latitude: 42.32623344,
                floor: 1,
                type: 'parking lot',
            },
        ],
        skipDuplicates: true,
    });

    //create chestnut edges
    await prismaClient.edges.createMany({
        data: [
            {
                originID: '1',
                originBuilding: 'chestnut',
                destinationID: '2',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '2',
                originBuilding: 'chestnut',
                destinationID: '1',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '1',
                originBuilding: 'chestnut',
                destinationID: '21',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '21',
                originBuilding: 'chestnut',
                destinationID: '1',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '2',
                originBuilding: 'chestnut',
                destinationID: '3',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '3',
                originBuilding: 'chestnut',
                destinationID: '2',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '2',
                originBuilding: 'chestnut',
                destinationID: '6',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '6',
                originBuilding: 'chestnut',
                destinationID: '2',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '3',
                originBuilding: 'chestnut',
                destinationID: '4',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '4',
                originBuilding: 'chestnut',
                destinationID: '3',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '4',
                originBuilding: 'chestnut',
                destinationID: '5',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '5',
                originBuilding: 'chestnut',
                destinationID: '4',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '5',
                originBuilding: 'chestnut',
                destinationID: '6',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '6',
                originBuilding: 'chestnut',
                destinationID: '5',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '6',
                originBuilding: 'chestnut',
                destinationID: '7',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '7',
                originBuilding: 'chestnut',
                destinationID: '6',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '7',
                originBuilding: 'chestnut',
                destinationID: '8',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '8',
                originBuilding: 'chestnut',
                destinationID: '7',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '8',
                originBuilding: 'chestnut',
                destinationID: '10',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '10',
                originBuilding: 'chestnut',
                destinationID: '8',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '10',
                originBuilding: 'chestnut',
                destinationID: '9',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '9',
                originBuilding: 'chestnut',
                destinationID: '10',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '9',
                originBuilding: 'chestnut',
                destinationID: '7',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '7',
                originBuilding: 'chestnut',
                destinationID: '9',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '10',
                originBuilding: 'chestnut',
                destinationID: '11',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '11',
                originBuilding: 'chestnut',
                destinationID: '10',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '11',
                originBuilding: 'chestnut',
                destinationID: '12',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '12',
                originBuilding: 'chestnut',
                destinationID: '11',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '11',
                originBuilding: 'chestnut',
                destinationID: '13',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '13',
                originBuilding: 'chestnut',
                destinationID: '11',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '10',
                originBuilding: 'chestnut',
                destinationID: '14',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '14',
                originBuilding: 'chestnut',
                destinationID: '10',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '14',
                originBuilding: 'chestnut',
                destinationID: '15',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '15',
                originBuilding: 'chestnut',
                destinationID: '14',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '15',
                originBuilding: 'chestnut',
                destinationID: '16',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '16',
                originBuilding: 'chestnut',
                destinationID: '15',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '16',
                originBuilding: 'chestnut',
                destinationID: '17',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '17',
                originBuilding: 'chestnut',
                destinationID: '16',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '17',
                originBuilding: 'chestnut',
                destinationID: '18',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '18',
                originBuilding: 'chestnut',
                destinationID: '17',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '18',
                originBuilding: 'chestnut',
                destinationID: '19',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '19',
                originBuilding: 'chestnut',
                destinationID: '18',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '13',
                originBuilding: 'chestnut',
                destinationID: '24',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '24',
                originBuilding: 'chestnut',
                destinationID: '13',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '24',
                originBuilding: 'chestnut',
                destinationID: '23',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '23',
                originBuilding: 'chestnut',
                destinationID: '24',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '23',
                originBuilding: 'chestnut',
                destinationID: '22',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '22',
                originBuilding: 'chestnut',
                destinationID: '23',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '22',
                originBuilding: 'chestnut',
                destinationID: '21',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '21',
                originBuilding: 'chestnut',
                destinationID: '22',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '21',
                originBuilding: 'chestnut',
                destinationID: '20',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '20',
                originBuilding: 'chestnut',
                destinationID: '21',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '24',
                originBuilding: 'chestnut',
                destinationID: '25',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '25',
                originBuilding: 'chestnut',
                destinationID: '24',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '25',
                originBuilding: 'chestnut',
                destinationID: '26',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '26',
                originBuilding: 'chestnut',
                destinationID: '25',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '26',
                originBuilding: 'chestnut',
                destinationID: '27',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '27',
                originBuilding: 'chestnut',
                destinationID: '26',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '27',
                originBuilding: 'chestnut',
                destinationID: '28',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '28',
                originBuilding: 'chestnut',
                destinationID: '27',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '26',
                originBuilding: 'chestnut',
                destinationID: '29',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '29',
                originBuilding: 'chestnut',
                destinationID: '26',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '29',
                originBuilding: 'chestnut',
                destinationID: '30',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '30',
                originBuilding: 'chestnut',
                destinationID: '29',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '30',
                originBuilding: 'chestnut',
                destinationID: '31',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '31',
                originBuilding: 'chestnut',
                destinationID: '30',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '31',
                originBuilding: 'chestnut',
                destinationID: '32',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '32',
                originBuilding: 'chestnut',
                destinationID: '31',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '32',
                originBuilding: 'chestnut',
                destinationID: '33',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
            {
                originID: '33',
                originBuilding: 'chestnut',
                destinationID: '32',
                destinationBuilding: 'chestnut',
                edgeLength: 1.0,
            },
        ],
        skipDuplicates: true,
    });

    //patriot floor 1
    await prismaClient.nodes.createMany({
        data: [
            {
                id: '1',
                building: 'patriot',
                latitude: 42.092325263502374,
                longitude: -71.26643953976514,
                floor: 1,
            },
            {
                id: '2',
                building: 'patriot',
                latitude: 42.09239391191179,
                longitude: -71.2663093166747,
                floor: 1,
            },
            {
                id: '3',
                building: 'patriot',
                latitude: 42.09244672031595,
                longitude: -71.26620166004217,
                floor: 1,
            },
            {
                id: '4',
                building: 'patriot',
                latitude: 42.09250636596044,
                longitude: -71.26599259030216,
                floor: 1,
            },
            {
                id: '5',
                building: 'patriot',
                latitude: 42.09258203533602,
                longitude: -71.26574232121449,
                floor: 1,
            },
            {
                id: '6',
                building: 'patriot',
                latitude: 42.09264064969599,
                longitude: -71.26556719877235,
                floor: 1,
            },
            {
                id: '7',
                building: 'patriot',
                latitude: 42.09268893011133,
                longitude: -71.26552467798457,
                floor: 1,
            },
            {
                id: '8',
                building: 'patriot',
                latitude: 42.09275615563234,
                longitude: -71.26561973685041,
                floor: 1,
            },
            {
                id: '9',
                building: 'patriot',
                latitude: 42.092818272839814,
                longitude: -71.26557400994359,
                floor: 1,
            },
            {
                id: '10',
                building: 'patriot',
                latitude: 42.092802797066255,
                longitude: -71.26553479318852,
                floor: 1,
            },
            {
                id: '11',
                building: 'patriot',
                latitude: 42.09287932585067,
                longitude: -71.26548708629825,
                floor: 1,
            },
            {
                id: '12',
                building: 'patriot',
                latitude: 42.09257579087317,
                longitude: -71.26620964332261,
                floor: 1,
            },
            {
                id: '13',
                building: 'patriot',
                latitude: 42.09272308389815,
                longitude: -71.26626765003955,
                floor: 1,
            },
            {
                id: '14',
                building: 'patriot',
                latitude: 42.092709747841155,
                longitude: -71.26633249429295,
                floor: 1,
            },
            {
                id: '15',
                building: 'patriot',
                latitude: 42.09283056315,
                longitude: -71.26630153010544,
                floor: 1,
            },
            {
                id: '16',
                building: 'patriot',
                latitude: 42.092847085392386,
                longitude: -71.26627274782572,
                floor: 1,
            },
            {
                id: '17',
                building: 'patriot',
                latitude: 42.0930923939284,
                longitude: -71.26634985275533,
                floor: 1,
            },
            {
                id: '18',
                building: 'patriot',
                latitude: 42.093084930532655,
                longitude: -71.26637340326018,
                floor: 1,
            },
            {
                id: '19',
                building: 'patriot',
                latitude: 42.093126227601026,
                longitude: -71.26639211866626,
                floor: 1,
            },
            {
                id: '20',
                building: 'patriot',
                latitude: 42.09317091427646,
                longitude: -71.26640494826489,
                floor: 1,
            },
            {
                id: '21',
                building: 'patriot',
                latitude: 42.093139262021474,
                longitude: -71.26651728628097,
                floor: 1,
            },
        ],
        skipDuplicates: true,
    });

    //patriot first floor edges
    await prismaClient.edges.createMany({
        data: [
            {
                originID: '1',
                originBuilding: 'patriot',
                destinationID: '2',
                destinationBuilding: 'patriot',
            },
            {
                originID: '2',
                originBuilding: 'patriot',
                destinationID: '3',
                destinationBuilding: 'patriot',
            },
            {
                originID: '3',
                originBuilding: 'patriot',
                destinationID: '4',
                destinationBuilding: 'patriot',
            },
            {
                originID: '3',
                originBuilding: 'patriot',
                destinationID: '12',
                destinationBuilding: 'patriot',
            },
            {
                originID: '4',
                originBuilding: 'patriot',
                destinationID: '5',
                destinationBuilding: 'patriot',
            },
            {
                originID: '5',
                originBuilding: 'patriot',
                destinationID: '6',
                destinationBuilding: 'patriot',
            },
            {
                originID: '6',
                originBuilding: 'patriot',
                destinationID: '7',
                destinationBuilding: 'patriot',
            },
            {
                originID: '6',
                originBuilding: 'patriot',
                destinationID: '8',
                destinationBuilding: 'patriot',
            },
            {
                originID: '8',
                originBuilding: 'patriot',
                destinationID: '9',
                destinationBuilding: 'patriot',
            },
            {
                originID: '9',
                originBuilding: 'patriot',
                destinationID: '10',
                destinationBuilding: 'patriot',
            },
            {
                originID: '10',
                originBuilding: 'patriot',
                destinationID: '11',
                destinationBuilding: 'patriot',
            },
            {
                originID: '12',
                originBuilding: 'patriot',
                destinationID: '13',
                destinationBuilding: 'patriot',
            },
            {
                originID: '13',
                originBuilding: 'patriot',
                destinationID: '14',
                destinationBuilding: 'patriot',
            },
            {
                originID: '13',
                originBuilding: 'patriot',
                destinationID: '15',
                destinationBuilding: 'patriot',
            },
            {
                originID: '15',
                originBuilding: 'patriot',
                destinationID: '16',
                destinationBuilding: 'patriot',
            },
            {
                originID: '16',
                originBuilding: 'patriot',
                destinationID: '17',
                destinationBuilding: 'patriot',
            },
            {
                originID: '17',
                originBuilding: 'patriot',
                destinationID: '18',
                destinationBuilding: 'patriot',
            },
            {
                originID: '18',
                originBuilding: 'patriot',
                destinationID: '19',
                destinationBuilding: 'patriot',
            },
            {
                originID: '19',
                originBuilding: 'patriot',
                destinationID: '20',
                destinationBuilding: 'patriot',
            },
            {
                originID: '20',
                originBuilding: 'patriot',
                destinationID: '21',
                destinationBuilding: 'patriot',
            },
        ],
        skipDuplicates: true,
    });

    //patriot floor 3
    await prismaClient.nodes.createMany({
        data: [
            {
                id: '22',
                building: 'patriot',
                latitude: 42.09287932585067,
                longitude: -71.26548708629825,
                floor: 3,
            },
            {
                id: '23',
                building: 'patriot',
                latitude: 42.092802797066255,
                longitude: -71.26553479318852,
                floor: 3,
            },
            {
                id: '24',
                building: 'patriot',
                latitude: 42.092446616579025,
                longitude: -71.26632648442099,
                floor: 3,
            },
            {
                id: '25',
                building: 'patriot',
                latitude: 42.09257001948173,
                longitude: -71.26661106790493,
                floor: 3,
            },
            {
                id: '26',
                building: 'patriot',
                latitude: 42.09265991767667,
                longitude: -71.26673843626864,
                floor: 3,
            },
            {
                id: '27',
                building: 'patriot',
                latitude: 42.09254219033414,
                longitude: -71.26684255057597,
                floor: 3,
            },
            {
                id: '28',
                building: 'patriot',
                latitude: 42.09216932712944,
                longitude: -71.26714600099068,
                floor: 3,
            },
            {
                id: '29',
                building: 'patriot',
                latitude: 42.092129831691636,
                longitude: -71.26707642194934,
                floor: 3,
            },
        ],
        skipDuplicates: true,
    });

    //patriot floor 3 edges
    await prismaClient.edges.createMany({
        data: [
            {
                originID: '22',
                originBuilding: 'patriot',
                destinationID: '23',
                destinationBuilding: 'patriot',
            },
            {
                originID: '23',
                originBuilding: 'patriot',
                destinationID: '24',
                destinationBuilding: 'patriot',
            },
            {
                originID: '24',
                originBuilding: 'patriot',
                destinationID: '25',
                destinationBuilding: 'patriot',
            },
            {
                originID: '25',
                originBuilding: 'patriot',
                destinationID: '26',
                destinationBuilding: 'patriot',
            },
            {
                originID: '26',
                originBuilding: 'patriot',
                destinationID: '27',
                destinationBuilding: 'patriot',
            },
            {
                originID: '27',
                originBuilding: 'patriot',
                destinationID: '28',
                destinationBuilding: 'patriot',
            },
            {
                originID: '28',
                originBuilding: 'patriot',
                destinationID: '29',
                destinationBuilding: 'patriot',
            },
        ],
        skipDuplicates: true,
    });


    //patriot 4th floor nodes
    await prismaClient.nodes.createMany({
        data: [
            {
                id: '30',
                building: 'patriot',
                latitude: 42.09287932585067,
                longitude: -71.26548708629825,
                floor: 4,
            },
            {
                id: '31',
                building: 'patriot',
                latitude: 42.092802797066255,
                longitude: -71.26553479318852,
                floor: 4,
            },
            {
                id: '32',
                building: 'patriot',
                latitude: 42.092446616579025,
                longitude: -71.26632648442099,
                floor: 4,
            },
            {
                id: '33',
                building: 'patriot',
                latitude: 42.09257001948173,
                longitude: -71.26661106790493,
                floor: 4,
            },
            {
                id: '34',
                building: 'patriot',
                latitude: 42.09265991767667,
                longitude: -71.26673843626864,
                floor: 4,
            },
            {
                id: '35',
                building: 'patriot',
                latitude: 42.09252290737345,
                longitude: -71.26685438533174,
                floor: 4,
            },
            {
                id: '36',
                building: 'patriot',
                latitude: 42.09250696911861,
                longitude: -71.26681962632223,
                floor: 4,
            },
            {
                id: '37',
                building: 'patriot',
                latitude: 42.09249106956309,
                longitude: -71.26683767699559,
                floor: 4,
            },
            {
                id: '38',
                building: 'patriot',
                latitude: 42.09239551481255,
                longitude: -71.2669572411527,
                floor: 4,
            },
            {
                id: '39',
                building: 'patriot',
                latitude: 42.09246019973989,
                longitude: -71.26703773885625,
                floor: 4,
            },
        ],
        skipDuplicates: true,
    });

    //patriot 4th floor edges
    await prismaClient.edges.createMany({
        data: [
            {
                originID: '30',
                originBuilding: 'patriot',
                destinationID: '31',
                destinationBuilding: 'patriot',
            },
            {
                originID: '31',
                originBuilding: 'patriot',
                destinationID: '32',
                destinationBuilding: 'patriot',
            },
            {
                originID: '32',
                originBuilding: 'patriot',
                destinationID: '33',
                destinationBuilding: 'patriot',
            },
            {
                originID: '33',
                originBuilding: 'patriot',
                destinationID: '34',
                destinationBuilding: 'patriot',
            },
            {
                originID: '34',
                originBuilding: 'patriot',
                destinationID: '35',
                destinationBuilding: 'patriot',
            },
            {
                originID: '35',
                originBuilding: 'patriot',
                destinationID: '36',
                destinationBuilding: 'patriot',
            },
            {
                originID: '35',
                originBuilding: 'patriot',
                destinationID: '38',
                destinationBuilding: 'patriot',
            },
            {
                originID: '36',
                originBuilding: 'patriot',
                destinationID: '37',
                destinationBuilding: 'patriot',
            },
            {
                originID: '38',
                originBuilding: 'patriot',
                destinationID: '39',
                destinationBuilding: 'patriot',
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
