
// import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
// import './index.css'
// import {BrowserRouter} from 'react-router-dom'
// import ShopContextProvider from './context/shopContext.jsx'

// createRoot(document.getElementById('root')).render(
 
//   <BrowserRouter>
//    <ShopContextProvider>
//    <App />
//     </ShopContextProvider>
  
//   </BrowserRouter>,
// )
// index.jsx
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import { ShopProvider } from './context/shopContext.jsx'; // Ensure this path is correct

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ShopProvider>
      <App />
    </ShopProvider>
  </BrowserRouter>
);
