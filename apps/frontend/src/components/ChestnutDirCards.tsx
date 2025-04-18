import { AnimatedDirCard } from '@/components/ui/animated-cards';

export function ChestnutDirCards() {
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
    ];
    return <AnimatedDirCard dirCard={dirCard} autoplay={true} />;
}
