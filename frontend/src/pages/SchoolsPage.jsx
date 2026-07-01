import { useEffect, useState } from 'react';
import { getSchools, deleteSchool, extractGlobalError } from '../api';
import DataTable from '../components/DataTable';
import SchoolForm from '../components/SchoolForm';
import Banner from '../components/Banner';

const COLUMNS = [
  { key: 'id',            label: 'ID',         render: v => <span className="tag-mono">{v}</span> },
  { key: 'schoolName',    label: 'Nome' },
  { key: 'location',      label: 'Localização' },
  { key: 'principalName', label: 'Diretor(a)' },
];

export default function SchoolsPage() {
  const [schools,       setSchools]      = useState([]);
  const [loading,       setLoading]      = useState(true);
  const [error,         setError]        = useState('');
  const [showForm,      setShowForm]     = useState(false);
  const [editingSchool, setEditingSchool] = useState(null);

  useEffect(() => {
    getSchools()
      .then(setSchools)
      .catch(() => setError('Não foi possível carregar as escolas.'))
      .finally(() => setLoading(false));
  }, []);

  function handleSuccess(school) {
    if (editingSchool) {
      setSchools(prev => prev.map(s => s.id === school.id ? school : s));
      setEditingSchool(null);
    } else {
      setSchools(prev => [school, ...prev]);
      setShowForm(false);
    }
  }

  async function handleDelete(school) {
    if (!window.confirm(`Excluir "${school.schoolName}"? Essa ação não pode ser desfeita.`)) return;
    try {
      await deleteSchool(school.id);
      setSchools(prev => prev.filter(s => s.id !== school.id));
    } catch (err) {
      setError(extractGlobalError(err));
    }
  }

  function openEdit(school) {
    setShowForm(false);
    setEditingSchool(school);
  }

  function cancelForm() {
    setShowForm(false);
    setEditingSchool(null);
  }

  const isFormOpen = showForm || !!editingSchool;

  return (
    <main className="page-shell">
      <div className="section-header">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Escolas</h1>
        <button
          className="btn btn-primary"
          onClick={() => isFormOpen ? cancelForm() : setShowForm(true)}
        >
          {isFormOpen ? 'Cancelar' : '+ Nova Escola'}
        </button>
      </div>

      {error && <Banner type="error" message={error} onClose={() => setError('')} />}

      {isFormOpen && (
        <SchoolForm
          initialSchool={editingSchool}
          onSuccess={handleSuccess}
          onCancel={cancelForm}
        />
      )}

      <DataTable
        columns={COLUMNS}
        rows={schools}
        loading={loading}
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
    </main>
  );
}
