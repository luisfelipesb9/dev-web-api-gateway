import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getStudentById, getSchools, deleteStudent, extractGlobalError } from '../api';
import StudentForm from '../components/StudentForm';
import SchoolCard from '../components/SchoolCard';
import Spinner from '../components/Spinner';
import Banner from '../components/Banner';

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student,     setStudent]     = useState(null);
  const [schools,     setSchools]     = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [notFound,    setNotFound]    = useState(false);
  const [serviceDown, setServiceDown] = useState(false);
  const [error,       setError]       = useState('');
  const [editing,     setEditing]     = useState(false);

  useEffect(() => {
    getStudentById(id)
      .then(data => {
        setStudent(data);
        if (data.school === null && data.schoolId != null) setServiceDown(true);
      })
      .catch(err => {
        if (err?.response?.status === 404) setNotFound(true);
        else if (err?.response?.status === 503) setServiceDown(true);
        else setError(extractGlobalError(err));
      })
      .finally(() => setLoading(false));
  }, [id]);

  function openEdit() {
    if (schools.length === 0) getSchools().then(setSchools).catch(() => {});
    setEditing(true);
  }

  function handleEditSuccess(updated) {
    setStudent(updated);
    setEditing(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Excluir "${student.name}"? Essa ação não pode ser desfeita.`)) return;
    try {
      await deleteStudent(student.id);
      navigate('/students');
    } catch (err) {
      setError(extractGlobalError(err));
    }
  }

  if (loading) return <main className="page-shell"><Spinner /></main>;

  if (notFound) {
    return (
      <main className="page-shell">
        <div className="not-found">
          <h2>Estudante não encontrado</h2>
          <p className="text-muted">O ID <span className="tag-mono">{id}</span> não existe.</p>
          <div style={{ marginTop: '1.5rem' }}>
            <Link to="/students" className="btn btn-secondary">← Voltar para Estudantes</Link>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-shell">
        <Banner type="error" message={error} onClose={() => setError('')} />
        <Link to="/students" className="back-link">← Voltar para Estudantes</Link>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <div className="detail-header">
        <Link to="/students" className="back-link">← Estudantes</Link>
        <div className="detail-title-row">
          <h1>{student.name}</h1>
          <div className="row-actions">
            <button className="btn btn-secondary" onClick={openEdit}>Editar</button>
            <button className="btn btn-danger" onClick={handleDelete}>Excluir</button>
          </div>
        </div>
      </div>

      {editing && (
        <StudentForm
          schools={schools}
          initialStudent={student}
          onSuccess={handleEditSuccess}
          onCancel={() => setEditing(false)}
        />
      )}

      {!editing && (
        <>
          <div className="detail-card">
            <div className="detail-fields">
              <div className="detail-field">
                <label>ID</label>
                <span><span className="tag-mono">{student.id}</span></span>
              </div>
              <div className="detail-field">
                <label>Nome</label>
                <span>{student.name}</span>
              </div>
              <div className="detail-field">
                <label>Idade</label>
                <span>{student.age} anos</span>
              </div>
              <div className="detail-field">
                <label>Gênero</label>
                <span><span className="tag">{student.gender}</span></span>
              </div>
            </div>
          </div>

          <h2 style={{ marginBottom: '0.75rem' }}>Escola Vinculada</h2>
          <SchoolCard school={student.school} serviceDown={serviceDown} />
        </>
      )}
    </main>
  );
}
