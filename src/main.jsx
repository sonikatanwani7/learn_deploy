import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './store/index'
import { BrowserRouter } from 'react-router-dom'
import {Provider} from 'react-redux'
import {CartProvider} from './context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <Provider store={store}>
      <CartProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CartProvider>
    </Provider>
    

  </StrictMode>,
)
