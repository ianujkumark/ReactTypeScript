
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import ViewPage from './components/ViewPage'
import NewData from './components/NewData'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/data" element={<Home/>} />
      <Route path="/newData" element={<NewData/>} />
      <Route path="/data/:id" element={<ViewPage/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
