import React from 'react'

function AuthMenu() {
    return (
        <div className="ml-1 mt-2 space-y-3 text-sm">

            <div className="flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer">
                <i className="ri-arrow-right-line text-xs"></i>
                <span>Sign In</span>
            </div>

            <div className="flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer">
                <i className="ri-arrow-right-line text-xs"></i>
                <span>Sign Up</span>
            </div>

            <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                <div className="flex items-center gap-2">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>Reset Password</span>
                </div>
                <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                    Pro
                </span>
            </div>

            <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                <div className="flex items-center gap-2">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>404 Page</span>
                </div>
                <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                    Pro
                </span>
            </div>

            <div className="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer">
                <div className="flex items-center gap-2">
                    <i className="ri-arrow-right-line text-xs"></i>
                    <span>500 Page</span>
                </div>
                <span className="bg-blue-500 text-[10px] px-2 py-[2px] rounded text-white">
                    Pro
                </span>
            </div>
        </div>
    )
}

export default AuthMenu
