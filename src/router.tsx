import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import NewProject from './pages/NewProject';
import UploadPlan from './pages/UploadPlan';
import AIAnalysis from './pages/AIAnalysis';
import BOQReport from './pages/BOQReport';
import Timeline from './pages/Timeline';
import MaterialTracker from './pages/MaterialTracker';
import SettingsPage from './pages/Settings';

export const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <AppLayout />,
            children: [
                { index: true, element: <Dashboard /> },
                { path: 'new-project', element: <NewProject /> },
                { path: 'upload', element: <UploadPlan /> },
                { path: 'analysis', element: <AIAnalysis /> },
                { path: 'boq', element: <BOQReport /> },
                { path: 'timeline', element: <Timeline /> },
                { path: 'materials', element: <MaterialTracker /> },
                { path: 'settings', element: <SettingsPage /> },
            ],
        },
    ],
    { basename: '/brickd/' },
);
