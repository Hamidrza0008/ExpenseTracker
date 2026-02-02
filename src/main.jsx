import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter , HashRouter} from "react-router-dom";

import App from './App.jsx'
import { EntryDataProvider } from './ContextData.jsx';

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <EntryDataProvider>
      <App />
    </EntryDataProvider>
  </HashRouter>,
)
