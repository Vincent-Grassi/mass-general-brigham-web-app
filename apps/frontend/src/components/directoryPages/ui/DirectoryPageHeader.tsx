import { IconMapPin, IconPhone } from '@tabler/icons-react';

const locationNames: Record<string, string> = {
    faulkner: 'Faulkner Hospital',
    patriot: 'Patriot Place',
    chestnut: 'Chestnut Hill',
    main: 'Main Campus',
};

export function DirectoryPageHeader({
    location,
    department,
    address,
    phoneNumber,
    floor,
}: {
    location: string;
    department: string;
    address: string;
    phoneNumber: string;
    floor: string | undefined;
}) {
    const readableLocation = locationNames[location.toLowerCase()] || location;

    return (
        <div className="text-4xl text-[#033F73]  font-bold">
            <div className="relative flex items-center justify-left">Brigham and Women's Hospital</div>
            <div>
                {readableLocation}: {department}
                <span className="block w-full h-[6px] bg-[#F2C063] align-middle mt-3 "></span>
            </div>
            <span className="flex justify-between items-center w-full mt-0">
                <div className=" text-xl text-[#033F73] font-bold relative flex items-center justify-start w-full">
                    <IconPhone className="h-10 w-10 text-[#F2C063]" />
                    <span>{phoneNumber}</span>
                </div>
                <div className=" text-2xl text-[#033F73] font-bold relative flex items-center justify-end w-full">
                    <IconMapPin className="h-10 w-10 text-[#F2C063]" />
                    <span>
                        {address}, floor {floor}
                    </span>
                </div>
            </span>
        </div>
    );
}
export default DirectoryPageHeader;
