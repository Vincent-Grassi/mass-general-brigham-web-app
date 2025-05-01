import * as React from 'react';

export function VisitorInfo() {
    return (
        <div className="bg-white p-10 shadow-md w-full mb-10 mx-auto">
            {/*max-w-[1350px] border-primary border-5 if we don't want full width of screen*/}
            <h2 className="text-4xl font-semibold mb-14 text-center">Visitor Info</h2>
            <div className="grid grid-cols-4 grid-rows-2 gap-3 space-x-3">
                <div>
                    <img
                        src="/parking.png"
                        alt="Parking Icon"
                        className="w-20 h-auto mb-8 object-cover mx-auto block"
                    />
                    <h2 className="font-bold text-center text-lg my-3">Parking</h2>
                    <p className="text-base">
                        Mass General Hospital offers convenient parking garages and valet services
                        for visitors and patients. Be sure to check parking rates and validation
                        options.
                    </p>
                </div>
                <div>
                    <img
                        src="/food.png"
                        alt="Food Icon"
                        className="w-20 h-20 mb-8 object-cover mx-auto block"
                    />
                    <h2 className="font-bold text-center text-lg my-3">Food & Dining</h2>
                    <p className="text-base">
                        Enjoy a variety of on-site dining options, including cafeterias, coffee
                        shops, and grab-and-go stations located throughout the hospital.
                    </p>
                </div>

                <div>
                    <img
                        src="/security.png"
                        alt="Security Icon"
                        className="w-20 h-20 mb-8 object-cover mx-auto block"
                    />
                    <h2 className="font-bold text-center text-lg my-3">Security</h2>
                    <p className="text-base">
                        Your safety is our priority. Security officers are available 24/7 to assist
                        visitors, monitor hospital grounds, and ensure a secure environment.
                    </p>
                </div>

                <div>
                    <img
                        src="/schedule.png"
                        alt="Schedule An Appointment Icon"
                        className="w-20 h-20 mb-8 object-cover mx-auto block"
                    />
                    <h2 className="font-bold text-center text-lg my-3">Schedule an Appointment</h2>
                    <p className="text-base">
                        Plan your visit by scheduling an appointment online or by phone.
                    </p>
                </div>

                <div>
                    <img
                        src="/pharmacy.png"
                        alt="Pharmacy Icon"
                        className="w-20 h-20 mb-8 object-cover mx-auto block"
                    />
                    <h2 className="font-bold text-center text-lg my-3">Retail Stores & Pharmacy</h2>
                    <p className="text-base">
                        Visit our on-site pharmacy and gift shops for prescription pick-ups,
                        wellness products, flowers, and gifts for loved ones.
                    </p>
                </div>
                <div>
                    <img
                        src="/wheelchair.png"
                        alt="Wheelchair Icon"
                        className="w-20 h-20 mb-8 object-cover mx-auto block"
                    />
                    <h2 className="font-bold text-center text-lg my-3">Accessibility Services</h2>
                    <p className="text-base">
                        We are committed to providing accessible care. Wheelchairs are available at
                        entrances, and elevators are equipped for accessibility. Please notify staff
                        in advance if you need special assistance during your visit.
                    </p>
                </div>
                <div>
                    <img
                        src="/visitor.png"
                        alt="Visitor Card Icon"
                        className="w-20 h-20 mb-8 object-cover mx-auto block"
                    />
                    <h2 className="font-bold text-center text-lg my-3">Visitor Guidelines</h2>
                    <p className="text-base">
                        Learn about our current visitor policies, including visiting hours, and
                        patient room restrictions.
                    </p>
                </div>
                <div>
                    <img
                        src="/transportation.png"
                        alt="Transportation Icon"
                        className="w-20 h-20 mb-8 object-cover mx-auto block"
                    />
                    <h2 className="font-bold text-center text-lg my-3">
                        Transportation & Directions
                    </h2>
                    <p className="text-base">
                        Get directions whether arriving by car, train, bus, or walking. Shuttle
                        services are available between some Mass General Brigham locations. Check
                        out our Navigation Page to help find your way to one of our locations.
                    </p>
                    <br />
                    <a href="/ChestnutHill" className="text-primary hover:underline">
                        Go to Navigation Page &gt;
                    </a>
                </div>
            </div>
        </div>
    );
}
