import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudents, getSchools, deleteStudent, extractGlobalError } from '../api';
import DataTable from '../components/DataTable';
import StudentForm from '../components/StudentForm';
import Banner from '../components/Banner';

const COLUMNS = [
  { key: 'name',     label: 'Nome' },
  { key: 'age',      label: 'Idade' },
  { key: 'gender',   label: 'Gênero' },
  { key: 'schoolId', label: 'ID Escola', render: v => v != null ? <span className="tag-mono">{v}</span> : '—' },
];

export default function StudentsPage() {
  const navigate = useNavigate();
  const [students,        setStudents]       = useState([]);
  const [schools,         setSchools]        = useState([]);
  const [loading,         setLoading]        = useState(true);
  const [error,           setError]          = useState('');
  const [showForm,        setShowForm]       = useState(false);
  const [editingStudent,  setEditingStudent] = useState(null);

  useEffect(() => {
    Promise.allSettled([getStudents(), getSchools()]).then(([r1, r2]) => {
      if (r1.status === 'fulfilled') setStudents(r1.value);
      else setError('Não foi possível carregar os estudantes.');
      if (r2.status === 'fulfilled') setSchools(r2.value);
      setLoading(false);
    });
  }, []);

  function handleSuccess(student) {
    if (editingStudent) {
      setStudents(prev => prev.map(s => s.id === student.id ? student : s));
      setEditingStudent(null);
    } else {
      setStudents(prev => [student, ...prev]);
      setShowForm(false);
    }
  }

  async function handleDelete(student) {
    if (!window.confirm(`Excluir "${student.name}"? Essa ação não pode ser desfeita.`)) return;
    try {
      await deleteStudent(student.id);
      setStudents(prev => prev.filter(s => s.id !== student.id));
    } catch (err) {
      setError(extractGlobalError(err));
    }
  }

  function openEdit(student) {
    setShowForm(false);
    setEditingStudent(student);
  }

  function cancelForm() {
    setShowForm(false);
    setEditingStudent(null);
  }

  const isFormOpen = showForm || !!editingStudent;

  return (
    <main className="page-shell">
      <div className="section-header">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Estudantes</h1>
        <button
          className="btn btn-primary"
          onClick={() => isFormOpen ? cancelForm() : setShowForm(true)}
        >
          {isFormOpen ? 'Cancelar' : '+ Novo Estudante'}
        </button>
      </div>

      {error && <Banner type="error" message={error} onClose={() => setError('')} />}

      {isFormOpen && (
        <StudentForm
          schools={schools}
          initialStudent={editingStudent}
          onSuccess={handleSuccess}
          onCancel={cancelForm}
        />
      )}

      <DataTable
        columns={COLUMNS}
        rows={students}
        loading={loading}
        onRowClick={row => navigate(`/students/${row.id}`)}
        actions={row => (
          <div className="row-actions">
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => openEdit(row)}
            >
              Editar
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(row)}
            >
              Excluir
            </button>
          </div>
        )}
      />

      {!loading && students.length > 0 && (
        <p className="text-muted mt-2" style={{ textAlign: 'center' }}>
          Clique em um estudante para ver os detalhes.
        </p>
      )}
    </main>
  );
}
