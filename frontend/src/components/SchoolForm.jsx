import { useState } from 'react';
import { createSchool, updateSchool, extractFieldErrors, extractGlobalError } from '../api';
import FieldError from './FieldError';
import Banner from './Banner';

const EMPTY = { schoolName: '', location: '', principalName: '' };

export default function SchoolForm({ initialSchool, onSuccess, onCancel }) {
  const isEdit = !!initialSchool;
  const [fields, setFields]     = useState(isEdit ? {
    schoolName:    initialSchool.schoolName    ?? '',
    location:      initialSchool.location      ?? '',
    principalName: initialSchool.principalName ?? '',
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
      const school = isEdit
        ? await updateSchool(initialSchool.id, fields)
        : await createSchool(fields);
      if (!isEdit) setFields(EMPTY);
      onSuccess(school);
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
      <h3>{isEdit ? 'Editar Escola' : 'Nova Escola'}</h3>
      {globalError && (
        <Banner type="error" message={globalError} onClose={() => setGE('')} />
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="schoolName">Nome da Escola</label>
            <input
              id="schoolName"
              className={`input${fieldErrors.schoolName ? ' input--error' : ''}`}
              value={fields.schoolName}
              onChange={e => set('schoolName', e.target.value)}
              placeholder="Ex: Escola Estadual Silva"
            />
            <FieldError message={fieldErrors.schoolName} />
          </div>
          <div className="form-group">
            <label htmlFor="location">Localização</label>
            <input
              id="location"
              className={`input${fieldErrors.location ? ' input--error' : ''}`}
              value={fields.location}
              onChange={e => set('location', e.target.value)}
              placeholder="Ex: São Paulo, SP"
            />
            <FieldError message={fieldErrors.location} />
          </div>
          <div className="form-group">
            <label htmlFor="principalName">Diretor(a)</label>
            <input
              id="principalName"
              className={`input${fieldErrors.principalName ? ' input--error' : ''}`}
              value={fields.principalName}
              onChange={e => set('principalName', e.target.value)}
              placeholder="Ex: Maria Oliveira"
            />
            <FieldError message={fieldErrors.principalName} />
          </div>
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Salvando…' : isEdit ? 'Atualizar Escola' : 'Salvar Escola'}
          </button>
        </div>
      </form>
    </div>
  );
}
