import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';

export function HospitalTestimonials() {
    const testimonials = [
        {
            quote: 'We must create a workflow and organization that is continuously benefiting the patient. Everything we do and think about is towards benefiting the patient while being mindful of our clinical teams.',
            name: 'Giles W.L. Boland',
            designation: "President of Brigham and Women's hospital",
            src: '/giles-boland.jpg',
        },
        {
            quote: "WPI's founding principles of theory and practice resonate strongly with me, WPI is a world-class institution with a unique and vital approach to teaching, learning, and discovery.",
            name: 'Grace Wong',
            designation: 'President of Worcester Polytechnic Institute',
            src: '/Grace-Wang.jpg',
        },
        {
            quote: 'It is always exciting for me to see students come up with creative software features that take their applications to the next level!',
            name: 'Professor Wong',
            designation: 'PHD, MBA Professor of Our Software Engineering Course',
            src: '/Prof-Wong.jpg',
        },
        {
            quote: "I'm a temporary photo to add more content",
            name: 'Temporary House MD',
            designation: 'House MD',
            src: '/doctor.jpg',
        },
    ];
    return <AnimatedTestimonials testimonials={testimonials} autoplay={true} />;
}
