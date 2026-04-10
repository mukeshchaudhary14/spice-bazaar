import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';  // Now in same folder
import './index.css';  // Now in same folder

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);