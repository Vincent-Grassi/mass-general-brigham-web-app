import * as React from "react"

export function CraigCard() {
    const [flipped, setFlipped] = React.useState(false)

    return (
        <div
            className="w-[270px] h-[340px] perspective cursor-pointer"
            onClick={() => setFlipped(!flipped)}
        >
            <div className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${flipped ? "rotate-y-180" : ""}`}>

                <div className="absolute w-full h-full backface-hidden bg-white rounded-xl shadow-md overflow-hidden">
                    <img
                        src="/craigPic.png"
                        alt="Profile Picture"
                        className="w-full h-3/4 object-cover"
                    />
                    <div className="text-center mt-2">
                        <h3 className="text-lg font-semibold">Craig Salois</h3>
                        <p className="text-sm text-gray-500">Back-end Engineer</p>
                    </div>
                </div>

                <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-[var(--primary)] text-white flex flex-col items-center justify-center text-center rounded-xl p-4">
                    <p className="text-center">"Growth and comfort do not coexist."</p>
                    <p/>- Ginni Rommetty
                </div>
            </div>
        </div>
    )
}