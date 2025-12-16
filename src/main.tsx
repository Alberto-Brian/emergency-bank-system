// src/main.tsx
import React from 'react';
import { createRoot } from 'react-dom/client'; // ← MUDOU NO REACT 18
import App from './ui/App';
import './index.css';
import './config/i18n';

const container = document.getElementById('root');
const root = createRoot(container!);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);



// import React from 'react';
// import ReactDOM from 'react-dom';
// import './index.css';
// import './config/i18n';
// import App from './App';

// ReactDOM.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
//   document.getElementById('root')
// );
