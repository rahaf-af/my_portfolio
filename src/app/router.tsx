import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '../pages/HomePage/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage';
import { AppLayout } from './layout/AppLayout';

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            { index: true, element: <HomePage /> },
            // the story page loads only when someone opens it
            { path: 'projects/:id', lazy: async () => ({ Component: (await import('../pages/ProjectPage/ProjectPage')).ProjectPage }) },
            { path: '*', element: <NotFoundPage /> },
        ],
    },
]);
