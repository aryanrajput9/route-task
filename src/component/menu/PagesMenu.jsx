import React from 'react'

function PagesMenu() {
    return (
        <div className="ml-1 mt-2 space-y-3 text-sm">

            <div className="flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer">
                <i className="ri-arrow-right-line text-xs"></i>
                <span>Settings</span>
            </div>

            <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                <div className="flex items-center gap-2">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>Projects</span>
                </div>
                <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                    Pro
                </span>
            </div>

            <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                <div className="flex items-center gap-2">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>Clients</span>
                </div>
                <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                    Pro
                </span>
            </div>

            <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                <div className="flex items-center gap-2">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>Orders</span>
                </div>
                <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                    Pro
                </span>
            </div>

            <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                <div className="flex items-center gap-2">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>Pricing</span>
                </div>
                <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                    Pro
                </span>
            </div>

            <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                <div className="flex items-center gap-2">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>Chat</span>
                </div>
                <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                    Pro
                </span>
            </div>

            <div className="flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer">
                <i className="ri-arrow-right-line text-xs"></i>
                <span>Blank Page</span>
            </div>

        </div>
    )
}

export default PagesMenu
