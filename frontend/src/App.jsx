
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Read from './components/Read';
import Create from './components/Create';
import Edit from './components/Edit';
import Navigation from './components/Navigation';


function App(){
  return(
    <BrowserRouter>
    <>
    <Navigation />
    <Routes>
      <Route  path='/' element={<Read/>}/>
      <Route  path='/create' element={<Create/>}/>
      <Route  path='/edit/:_id' element={<Edit/>}/>
    </Routes>
    </>
    </BrowserRouter>
  )
}

export default App;