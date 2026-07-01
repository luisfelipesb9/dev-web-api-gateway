import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSchools, getStudents } from '../api';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';
import Banner from '../components/Banner';

const STUDENT_COLS = [
  { key: 'name',     label: 'Nome' },
  { key: 'age',      label: 'Idade' },
  { key: 'gender',   label: 'Gênero' },
  { key: 'schoolId', label: 'ID Escola', render: v => v != null ? <span className="tag-mono">{v}</span> : '—' },
];

export default function Dashboard() {
  const [schools,  setSchools]  = useState([]);
  const [students, setStudents] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [errors,   setErrors]   = useState([]);

  useEffect(() => {
    Promise.allSettled([getSchools(), getStudents()]).then(([r1, r2]) => {
      const errs = [];
      if (r1.status === 'fulfilled') setSchools(r1.value);
      else errs.push('Não foi possível carregar as escolas.');
      if (r2.status === 'fulfilled') setStudents(r2.value);
      else errs.push('Não foi possível carregar os estudantes.');
      setErrors(errs);
      setLoading(false);
    });
  }, []);

  const recentStudents = students.slice(-5).reverse();

  return (
    <main className="page-shell">
      <h1 className="page-title">Dashboard</h1>

      {errors.map(msg => (
        <Banner key={msg} type="error" message={msg} />
      ))}

      <div className="stat-grid">
        <StatCard label="Total de Escolas"    value={schools.length}  loading={loading} />
        <StatCard label="Total de Estudantes" value={students.length} loading={loading} />
      </div>

      <div className="section-header">
        <h2>Estudantes Recentes</h2>
        <Link to="/students" className="btn btn-secondary" style={{ fontSize: '0.875rem' }}>
          Ver todos →
        </Link>
      </div>

      <DataTable
        columns={STUDENT_COLS}
        rows={recentStudents}
        loading={loading}
      />
    </main>
  );
}
