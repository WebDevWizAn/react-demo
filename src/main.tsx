import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import './components/Message/index.tsx';
import router from './router/index.tsx';

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={router} />
)
