import React from 'react'

function DashboardMenu() {
    return (
        <div>
            {/* Sub Menu */}
            <div className="ml-1 space-y-3 text-sm">

                <div className="flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>Analytics</span>
                </div>

                <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                    <div className="flex items-center gap-2">
                        <i className="ri-arrow-right-line text-xs"></i>
                        <span>E-Commerce</span>
                    </div>
                    <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                        Pro
                    </span>
                </div>

                <div className="flex items-center justify-between text-blue-400 cursor-pointer">
                    <div className="flex items-center gap-2">
                        <i className="ri-arrow-right-line text-xs"></i>
                        <span>Crypto</span>
                    </div>
                    <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                        Pro
                    </span>
                </div>

            </div>
        </div>
    )
}

export default DashboardMenu
