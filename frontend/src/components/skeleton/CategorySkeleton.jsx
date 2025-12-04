import React from 'react'

const CategorySkeleton = () => {
    return (
        <div>
                <div className=' flex flex-col gap-5 ' >
                    <div className="max-w-60 h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                    <div className="max-w-60 h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                    <div className="max-w-60 h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                    <div className="max-w-60 h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                    <div className="max-w-60 h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                    <div className="max-w-60 h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                    <div className="max-w-60 h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                </div>
        </div>
    )
}

export default CategorySkeleton