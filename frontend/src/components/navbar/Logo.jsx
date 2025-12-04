import React from 'react'
import { Link } from 'react-router-dom'
import { FaLeaf } from "react-icons/fa6";

const Logo = ({color = "#2c3e36", url="/"}) => {
    return (
        <Link to={url} className={` text-green-800 text-[25px] flex items-center gap-[5px]`} >
            <FaLeaf />
            <p className={`text-[${color}] font-bold`}>Pottery</p>
        </Link>
    )
}

export default Logo