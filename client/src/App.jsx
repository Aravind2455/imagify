import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Result from './pages/Result'
import BuyCredit from './pages/BuyCredit'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Login from './components/Login'
import { AppContext } from './context/AppContext'

const App = () => {
  
  const {user , displayForm } = useContext(AppContext)
  return (
    
    <div className='px-4 sm:px-10 md:px-14 lg:px-28  min-h-screen bg-gradient-to-b from-teal-100 to-orange-100 ' >
      
      
      <NavBar></NavBar>
      {
        displayForm && <Login></Login>
      }
      

      <Routes>
        <Route path='/' element={<Home></Home>}  ></Route>
        <Route path='/result' element={<Result></Result>}  ></Route>
        <Route path='/buycredit' element={<BuyCredit></BuyCredit>}  ></Route>
      </Routes>
      <Footer></Footer>
      
      
    </div>
  )
}

export default App