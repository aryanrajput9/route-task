import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'
import DashboardMenu from './menu/DashboardMenu'
import PagesMenu from './menu/PagesMenu'
import AuthMenu from './menu/AuthMenu'
import { useNavigate } from 'react-router-dom'

export default function Nav() {

    const [openMenu, setOpenMenu] = useState(null)
    const [active, setActive] = useState(null)
    const navigate = useNavigate()

    const handleClick = (menu) => {
        setOpenMenu(openMenu === menu ? null : menu)
        setActive(menu)
    }

    return (
        <div className='w-[280px] min-h-screen bg-[#1e293b] text-gray-300 p-5'>

            {/* Profile */}
            <div className='flex items-center gap-3 mb-8'>
                <img
                    src="https://i.pravatar.cc/60"
                    alt=""
                    className='w-12 h-12 rounded-lg object-cover'
                />
                <div>
                    <h2 className='text-white font-semibold'>Aryan Rajput</h2>
                    <p className='text-sm text-gray-400'>Designer</p>
                </div>
            </div>

            <p className='text-gray-400 text-sm mb-3'>Pages</p>

            {/* ================= DASHBOARD ================= */}
            <div className="mb-2">
                <div
                    onClick={() => {
                        handleClick("dashboard"); navigate("/dashboard")
                    }}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all
          ${active === "dashboard"
                            ? "bg-[#334155] text-white border-l-4 border-blue-500"
                            : "hover:bg-[#334155]/50"
                        }`}
                >
                    <div className="flex items-center gap-2">
                        <i className="ri-sound-module-line"></i>
                        <span className="font-medium">Dashboards</span>
                    </div>

                    <i className={`ri-arrow-down-s-line transition ${openMenu === "dashboard" ? "rotate-180" : ""}`}></i>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${openMenu === "dashboard" ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                    <DashboardMenu />
                </div>
            </div>

            {/* ================= PAGES ================= */}
            <div className="mb-2">
                <div
                    onClick={() => {
                        handleClick("pages");
                        navigate("/pages")
                    }}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all
          ${active === "pages"
                            ? "bg-[#334155] text-white border-l-4 border-blue-500"
                            : "hover:bg-[#334155]/50"
                        }`}
                >
                    <div className="flex items-center gap-2">
                        <i className="ri-folder-2-line"></i>
                        <span >Pages</span>
                    </div>

                    <i className={`ri-arrow-down-s-line transition ${openMenu === "pages" ? "rotate-180" : ""}`}></i>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${openMenu === "pages" ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                    <PagesMenu />
                </div>
            </div>

            {/* ================= SIMPLE ITEMS ================= */}
            <div
                onClick={() => {
                    setActive("profile");
                    navigate("/profile")
                }}
                className={`flex mb-2 items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all
        ${active === "profile"
                        ? "bg-[#334155] text-white border-l-4 border-blue-500"
                        : "hover:bg-[#334155]/50"
                    }`}
            >
                <i className="ri-user-line"></i>
                <span>Profile</span>
            </div>

            <div
                onClick={() => {
                    setActive("invoice");
                    navigate("invoice")
                }}
                className={`flex items-center mb-2 gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all
        ${active === "invoice"
                        ? "bg-[#334155] text-white border-l-4 border-blue-500"
                        : "hover:bg-[#334155]/50"
                    }`}
            >
                <i className="ri-receipt-line"></i>
                <span>Invoice</span>
            </div>

            <div onClick={() => {
                setActive("tasks");
                navigate("tasks")
            }} className="flex items-center justify-between w-full  hover:bg-[#334155]/50 mb-2 rounded-lg cursor-pointer">
                <div className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all
        ${active === "tasks"
                        ? "bg-[#334155] text-white border-l-4 border-blue-500"
                        : "hover:bg-[#334155]/50"
                    }`}>
                    <div className="flex items-center gap-2">
                        <i className="ri-list-check"></i>
                        <span>Tasks</span>
                    </div>
                    <span className="bg-blue-500 text-xs px-2 py-0.5 rounded text-white">Pro</span>
                </div>
            </div>

            <div onClick={() => {
                setActive("calendar");
                navigate("/calender")
            }} className="flex justify-between items-center mb-2  justify-between hover:bg-[#334155]/50 rounded-lg cursor-pointer">
                <div className={`flex w-full justify-between items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all
        ${active === "calendar"
                        ? "bg-[#334155] text-white border-l-4 border-blue-500"
                        : "hover:bg-[#334155]/50"
                    }`}>
                    <div className="flex items-center gap-2">
                        <i className="ri-calendar-line"></i>
                        <span>Calendar</span>
                    </div>
                    <span className="bg-blue-500 text-xs px-2 py-0.5 rounded text-white">Pro</span>
                </div>
            </div>

            {/* ================= AUTH ================= */}
            <div className="mt-2">
                <div
                    onClick={() => {
                        handleClick("auth");
                        navigate("/auth")
                    }}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all
          ${active === "auth"
                            ? "bg-[#334155] text-white border-l-4 border-blue-500"
                            : "hover:bg-[#334155]/50"
                        }`}
                >
                    <div className="flex items-center gap-2">
                        <i className="ri-group-line"></i>
                        <span>Auth</span>
                    </div>

                    <i className={`ri-arrow-down-s-line transition ${openMenu === "auth" ? "rotate-180" : ""}`}></i>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${openMenu === "auth" ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                    <AuthMenu />
                </div>
            </div>

        </div >
    )
}