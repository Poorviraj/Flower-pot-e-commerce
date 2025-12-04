import React from 'react'

const Quality = ({ name, description, icon: Icon }) => {
    return (
        <div className=' flex flex-col items-center justify-center text-center ' >
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#EAE8E4] mb-4">
                <Icon className=" text-2xl text-[#4A5C43] " />
            </div>
            <h3 className="text-[21px] font-bold font-[ui-sans-serif] text-brand-dark">{name}</h3>
            <p className="mt-2 text-gray-600 w-[90%] text-[17px] font-normal font-[Liberation Mono] ">{description}</p>
        </div>
    )
}

export default Quality