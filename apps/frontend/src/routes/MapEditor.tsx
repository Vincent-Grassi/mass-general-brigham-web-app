import ChestnutMap1Edit from '@/components/Maps/ChestnutMap1Edit.tsx';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const MapEditor = () => {
    return (
        <div style={{ width: '800px', height: '600px' }}>
            <ChestnutMap1Edit parkingID={3} departmentID={22} type={'graph'} />
        </div>
    );
};

export default MapEditor;
