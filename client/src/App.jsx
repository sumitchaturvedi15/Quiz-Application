import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Result from './pages/Result'
function App() {

  return (
    <BrowserRouter>
      <Navbar/>
      <div className='p-4 max-w-2xl mx-auto'>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/quiz' element={<Quiz/>}/>
            <Route path='/result' element={<Result/>}/>
          </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
