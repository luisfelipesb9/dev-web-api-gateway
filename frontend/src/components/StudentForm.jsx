import { useState } from 'react';
import { createStudent, updateStudent, extractFieldErrors, extractGlobalError } from '../api';
import FieldError from './FieldError';
import Banner from './Banner';

const EMPTY = { name: '', age: '', gender: '', schoolId: '' };

export default function StudentForm({ schools, initialStudent, onSuccess, onCancel }) {
  const isEdit = !!initialStudent;
  const [fields, setFields]     = useState(isEdit ? {
    name:     initialStudent.name     ?? '',
    age:      initialStudent.age      ?? '',
    gender:   initialStudent.gender   ?? '',
    schoolId: initialStudent.schoolId ?? '',
  } : EMPTY);
  const [fieldErrors, setFE]    = useState({});
  const [globalError, setGE]    = useState('');
  const [submitting, setSubmit] = useState(false);

  function set(key, val) {
    setFields(prev => ({ ...prev, [key]: val }));
    setFE(prev => ({ ...prev, [key]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmit(true);
    setFE({});
    setGE('');
    try {
      const payload = {
        name:   fields.name,
        age:    fields.age ? Number(fields.age) : undefined,
        gender: fields.gender,
        ...(fields.schoolId ? { schoolId: Number(fields.schoolId) } : {}),
      };
      const student = isEdit
        ? await updateStudent(initialStudent.id, payload)
        : await createStudent(payload);
      if (!isEdit) setFields(EMPTY);
      onSuccess(student);
    } catch (err) {
      const fe = extractFieldErrors(err);
      if (fe) setFE(fe);
      else setGE(extractGlobalError(err));
    } finally {
      setSubmit(false);
    }
  }

  return (
    <div className="form-card">
      <h3>{isEdit ? 'Editar Estudante' : 'Novo Estudante'}</h3>
      {globalError && (
        <Banner type="error" message={globalError} onClose={() => setGE('')} />
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="studentName">Nome</label>
            <input
              id="studentName"
              className={`input${fieldErrors.name ? ' input--error' : ''}`}
              value={fields.name}
              onChange={e => set('name', e.target.value)}
              placeholder="Ex: João Silva"
            />
            <FieldError message={fieldErrors.name} />
          </div>
          <div className="form-group">
            <label htmlFor="studentAge">Idade</label>
            <input
              id="studentAge"
              type="number"
              min="1"
              className={`input${fieldErrors.age ? ' input--error' : ''}`}
              value={fields.age}
              onChange={e => set('age', e.target.value)}
              placeholder="Ex: 18"
            />
            <FieldError message={fieldErrors.age} />
          </div>
          <div className="form-group">
            <label htmlFor="studentGender">Gênero</label>
            <select
              id="studentGender"
              className={`input${fieldErrors.gender ? ' input--error' : ''}`}
              value={fields.gender}
              onChange={e => set('gender', e.target.value)}
            >
              <option value="">Selecione…</option>
              <option value="Masculino">Masculino</option>
              <option value="Feminino">Feminino</option>
              <option value="Outro">Outro</option>
            </select>
            <FieldError message={fieldErrors.gender} />
          </div>
          <div className="form-group">
            <label htmlFor="studentSchool">Escola (opcional)</label>
            <select
              id="studentSchool"
              className="input"
              value={fields.schoolId}
              onChange={e => set('schoolId', e.target.value)}
            >
              <option value="">— Sem escola —</option>
              {schools.map(s => (
                <option key={s.id} value={s.id}>{s.schoolName}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Salvando…' : isEdit ? 'Atualizar Estudante' : 'Salvar Estudante'}
          </button>
        </div>
      </form>
    </div>
  );
}
