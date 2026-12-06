import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '../pages/HomePage/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage';
import { AppLayout } from './layout/AppLayout';

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: '*', element: <NotFoundPage /> },
        ],
    },
]);
