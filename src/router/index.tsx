import { createBrowserRouter, Form, Navigate } from 'react-router-dom';

import App from '../App';
import UseStatePage from '../pages/useState/index';
import UseEffectPage from '../pages/useEffect/index';
import Component from '../pages/component/index'
import Page404 from '../pages/404/index';

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Navigate to="useEffect" replace />
            },
            {
                path: 'useState',
                element: <UseStatePage />
            },
            {
                path: 'useEffect',
                element: <UseEffectPage />
            },
            {
                path: 'component',
                element: <Component />
            },
            {
                path: '/*',
                element: <Page404 />
            }
        ]
    },
]);

export default router;