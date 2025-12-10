// client/src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Inscription from './pages/Inscription';
import Connexion from './pages/Connexion';
import AdminPage from './pages/AdminPage';
import EditorPage from './pages/EditorPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeroList from './pages/HeroList';
import HeroDetail from './pages/HeroDetail';
import HeroForm from './pages/HeroForm';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/admin" element={
            <ProtectedRoute requiredRole="admin">
              <AdminPage />
            </ProtectedRoute>
          } />
          <Route path="/editeur" element={
            <ProtectedRoute requiredRole="éditeur">
              <EditorPage />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
      <Router>
      <Routes>
        <Route path="/heroes" element={<HeroList />} />
        <Route path="/heroes/ajouter" element={<HeroForm />} />
        <Route path="/heroes/modifier/:id" element={<HeroForm />} />
        <Route path="/heroes/:id" element={<HeroDetail />} />
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;
