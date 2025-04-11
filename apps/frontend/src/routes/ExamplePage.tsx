import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LargeCarousel } from '@/components/WholeScreenCarousel.tsx';
import { SparklesPreview } from '@/components/ui/sparkles-demo.tsx';

const ExamplePage = () => {
    const navigate = useNavigate();

    return (
        <>
            {/*<SparklesPreview></SparklesPreview>*/}
            <LargeCarousel />
        </>
    );
};

export default ExamplePage;
