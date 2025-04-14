import { IconMapPin } from '@tabler/icons-react';

export function DirectoryPageHeader({
    location,
    department,
    address,
}: {
    location: string;
    department: string;
    address: string;
}) {
    return (
        <div>
            <div className="text-6xl text-[#033F73] font-bold">
                <div className="relative flex items-center justify-left">Mass Brigham Hospital</div>
                <div>
                    {location}: {department}
                    <span className="block w-full h-[6px] bg-[#F2C063] align-middle mt-3 "></span>
                </div>
            </div>
            <IconMapPin className="h-4 w-4 text-[#F2C063]" />
        </div>
    );
}
export default DirectoryPageHeader;
