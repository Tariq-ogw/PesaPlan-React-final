// This is where React starts.
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'   // the Bootstrap styles
import App from './App.jsx'

// BrowserRouter lets every component inside it read and change the web address (the URL).
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
