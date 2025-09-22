

import './App.css'
import { ModeToggle } from './components/mode-toggle'
import Rochu from './Racha'


import Anil from './ui/Button'
import { CardDemo } from './ui/login'

function App() {


  return (
    <div className='h-screen w-full bg-green-200 text-white'> 
    
    
    <Anil/>
    <CardDemo/>
    <ModeToggle/>
    <p className='text-black'>hello</p>
    <Rochu/>
    
    </div>
  )
}

export default App
