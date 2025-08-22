// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Routes , Route } from 'react-router-dom'
import Dashboard from './pages/dashboard'
import Home from './pages/home'
import AddUser from './pages/addUser'
import ViewUser from './pages/viewuser'
import Login from './pages/login'
import ProtectedRoutes from './context/protectedRoutes'
import UnAuth from './pages/unAuthAcc'
import EditUser from './pages/editUser'
// import TaskManager from './pages/unAuthAcc'
import About from './pages/About'
import UserDashboard from './pages/user/userDashboard'
import Logout from './pages/logout'
import Task from './pages/user/Task'
import "animate.css/animate.min.css";

function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/dash' element={
        <ProtectedRoutes userRole="admin">
              <Dashboard /> 
        </ProtectedRoutes>
          }>
        <Route path='home' element={ <Home />  } />
        <Route path='add' element={ <AddUser />  } />
        <Route path='view' element={ <ViewUser />  } />
        <Route path='edit/:uid' element={ <EditUser />  } />
        <Route path='about' element={ <About />  } />

        {/* <Route path='view/:nm' element={ <ViewUser />  } /> */}
      </Route>  
      
      <Route path='/unAuth' element={<UnAuth />} />
      
<Route path="/logout" element={<Logout />} />

     <Route path='/userDash' element={
        <ProtectedRoutes userRole="user">
              <UserDashboard /> 
        </ProtectedRoutes>
          }>
        <Route path='home' element={ <Home />  } />
        <Route path='task' element={ <Task />  } />
        {/* <Route path='view' element={ <ViewUser />  } />
        <Route path='edit/:uid' element={ <EditUser />  } />
        <Route path='about' element={ <About />  } /> */}

        {/* <Route path='view/:nm' element={ <ViewUser />  } /> */}
      </Route>



    </Routes>
      
    </>
  )
}

export default App
