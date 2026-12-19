import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Lookbook } from '@/juice/lookbook/Lookbook'
import { stories } from './demo/stories'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Lookbook stories={stories} env={import.meta.env.PROD ? 'playground' : 'local'} title="Playground" logo={<img src={`${import.meta.env.BASE_URL}juice-logo.png`} alt="Juice" className="h-7 w-auto" />} />
  </StrictMode>,
)
