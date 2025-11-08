import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { Todo } from './Todo.jsx'
import { First } from './Componant/First.jsx'
import { Users } from './Componant/Users.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    {/* <First /> */}
    {/* <Users /> */}
    <App />
  </StrictMode>,
)
