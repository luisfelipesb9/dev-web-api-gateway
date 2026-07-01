import Banner from './Banner';

export default function SchoolCard({ school, serviceDown }) {
  if (serviceDown && !school) {
    return (
      <Banner
        type="warning"
        message="Serviço de escolas temporariamente indisponível. Dados da escola não disponíveis."
      />
    );
  }

  if (!school) {
    return (
      <div className="school-card">
        <h3>Escola</h3>
        <p className="text-muted">Este estudante não está vinculado a uma escola.</p>
      </div>
    );
  }

  return (
    <div className="school-card">
      <h3>Escola</h3>
      <div className="school-detail-grid">
        <div className="school-detail-item">
          <label>ID</label>
          <span><span className="tag-mono">{school.id}</span></span>
        </div>
        <div className="school-detail-item">
          <label>Nome</label>
          <span>{school.schoolName}</span>
        </div>
        <div className="school-detail-item">
          <label>Localização</label>
          <span>{school.location}</span>
        </div>
        <div className="school-detail-item">
          <label>Diretor(a)</label>
          <span>{school.principalName}</span>
        </div>
      </div>
    </div>
  );
}
