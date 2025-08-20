
import { Route, Routes } from 'react-router-dom'
import './App.css'
import RootLayout from './components/layout/RootLayout'
import Home from '/src/components/Pages/Home'
import Shop from '/src/components/Pages/Shop'
import About from '/src/components/Pages/About'
import Contact from '/src/components/Pages/Contact'
import Journal from '/src/components/Pages/Journal'
import Error from './components/Pages/Error'

function App() {
  
  return (
    <>
    <Routes>
      <Route path="/" element={<RootLayout />}>
      <Route index element={<Home/>}/>
      <Route path='shop' element={<Shop/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='contact' element={<Contact/>}/>
      <Route path='journal' element={<Journal/>}/>
      <Route path='*' element={<Error/>}/>
      </Route>
    </Routes>
    </>
  )
}

export default App
