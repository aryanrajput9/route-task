import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../component/Dashboard'
import PageScreens from '../component/PageScreens'
import ProfileScreen from '../component/ProfileScreen'
import InvoiceScreen from '../component/InvoiceScreen'
import TaskScreen from '../component/TaskScreen'
import CalenderScreen from '../component/CalenderScreen'
import AuthScreen from '../component/AuthScreen'



function Approutes() {
    return (
        <div>
            <Routes>


                {/* default */}


                {/* pages */}
                <Route path='/' element={<Dashboard></Dashboard>}></Route>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="pageSceen" element={<PageScreens />} />
                <Route path='profile' element={<ProfileScreen></ProfileScreen>}></Route>
                <Route path='invoice' element={<InvoiceScreen></InvoiceScreen>}></Route>
                <Route path='tasks' element={<TaskScreen></TaskScreen>}></Route>
                <Route path='calender' element={<CalenderScreen></CalenderScreen>}></Route>
                <Route path='auth' element={<AuthScreen></AuthScreen>}></Route>



            </Routes>
        </div >
    )
}

export default Approutes
