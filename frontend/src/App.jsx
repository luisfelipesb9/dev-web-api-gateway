import { Routes, Route, Link } from 'react-router-dom';
import Navbar        from './components/Navbar';
import Dashboard     from './pages/Dashboard';
import SchoolsPage   from './pages/SchoolsPage';
import StudentsPage  from './pages/StudentsPage';
import StudentDetail from './pages/StudentDetail';

function NotFound() {
  return (
    <main className="page-shell">
      <div className="not-found">
        <h2>Página não encontrada</h2>
        <p className="text-muted">O endereço acessado não existe.</p>
        <div style={{ marginTop: '1.5rem' }}>
          <Link to="/" className="btn btn-primary">Ir para o Dashboard</Link>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <Routes>
        <Route path="/"             element={<Dashboard />} />
        <Route path="/schools"      element={<SchoolsPage />} />
        <Route path="/students"     element={<StudentsPage />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="*"             element={<NotFound />} />
      </Routes>
    </div>
  );
}
