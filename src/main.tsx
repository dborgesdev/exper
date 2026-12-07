import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './index.css'
import './experience.css'
import './correcoes-v2.css'
import App from './App'

const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />)
} else {
  createRoot(root).render(<App />)
}
