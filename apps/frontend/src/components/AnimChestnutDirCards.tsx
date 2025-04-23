import { AnimatedDirCard } from '@/components/ui/animated-cards';

export function AnimChestnutDirCards() {
    const dirCard = [
        {
            physGroup: 'Allergy and Clinical Immunology',
            services: 'Allergy, (environmental, food, medication, and\n' +
                'venoms), asthma, anaphylaxis, angioedema,\n' +
                'sinusitis, and immunodeficiency',
            telephone: "617-732-9850",
            address: "850 Boylston St, Chestnut Hill, MA",
            src: '/giles-boland.jpg',
        },
        {
            physGroup: 'Backup Child Care Center',
            services: 'Backup childcare for employees',
            telephone: "617-732-9543",
            address: "850 Boylston St, Chestnut Hill, MA",
            src: '/giles-boland.jpg',
        },
        {
            physGroup: 'Brigham Dermatology Associates',
            services: 'Medical and surgical dermatology',
            telephone: "617-732-9543",
            address: "850 Boylston St, Chestnut Hill, MA",
            src: '/giles-boland.jpg',
        },
    ];
    return <AnimatedDirCard dirCard={dirCard} autoplay={true} />;
}
