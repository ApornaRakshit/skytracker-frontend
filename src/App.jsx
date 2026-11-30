import AppRoutes from './routes/AppRoutes';
import { SiteProvider } from './context/SiteContext';

function App() {
  return (
    <SiteProvider>
      <AppRoutes />
    </SiteProvider>
  );
}

export default App;
