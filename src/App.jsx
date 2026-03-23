import { createBrowserRouter, RouterProvider, Outlet } from 'react-router';
import { ThemeProvider } from './context/ThemeContext';
import { TrackerProvider } from './context/TrackerContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ModuleDetail from './pages/ModuleDetail';
import BandScores from './pages/BandScores';
import Tracker from './pages/Tracker';

function AppLayout() {
  return (
    <ThemeProvider>
      <TrackerProvider>
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
            <Topbar />
            <main className="flex-1 overflow-y-auto">
              <Outlet />
            </main>
            <Footer />
          </div>
        </div>
      </TrackerProvider>
    </ThemeProvider>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: ':moduleId', element: <ModuleDetail /> },
      { path: 'band-scores', element: <BandScores /> },
      { path: 'tracker', element: <Tracker /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
