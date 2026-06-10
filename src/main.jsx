import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import General from './General'
import Educational from './Educational'
import Practical from './Practical'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <General />
    <Educational />
    <Practical />
  </StrictMode>,
)
