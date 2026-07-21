import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import CriminalRoutes from './routes/CriminalRoutes';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CriminalRoutes />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
