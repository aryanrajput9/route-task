import React from 'react'
import Dashboard from './component/Dashboard'
import Nav from './component/Nav'
import Approutes from './routes/Approutes'

function App() {
  return (
    <div className='flex'>

      <Nav></Nav>
      <div className='flex-1'>
        <Approutes></Approutes>
      </div>



    </div>
  )
}

export default App
