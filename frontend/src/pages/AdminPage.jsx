import React, { useEffect, useState } from 'react';
import Modal from '../components/Modal';

function AdminPage({ token }) {
  const [potions, setPotions] = useState([]);
  const [modalState, setModalState] = useState({ isOpen: false, potionId: null });
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    price: ''
  });

  const fetchPotions = () => {
    fetch('http://localhost:3001/api/potions')
      .then(res => res.json())
      .then(data => setPotions(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchPotions();
  }, []);

  const handleDeleteClick = (id) => {
    setModalState({ isOpen: true, potionId: id });
  };

  const confirmDelete = () => {
    const { potionId } = modalState;
    if (!potionId) return;

    fetch(`http://localhost:3001/api/potions/${potionId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) throw new Error('Acesso negado');
        fetchPotions();
      })
      .catch(err => {
        console.error(err);
        alert('Erro ao remover: ' + err.message);
      })
      .finally(() => {
        setModalState({ isOpen: false, potionId: null });
      });
  };

  const cancelDelete = () => {
    setModalState({ isOpen: false, potionId: null });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:3001/api/potions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    })
      .then(res => {
        if (!res.ok) throw new Error('Acesso negado ou erro no servidor');
        fetchPotions();
        setFormData({ name: '', description: '', image: '', price: '' });
      })
      .catch(err => {
        console.error(err);
        alert('Erro ao cadastrar: ' + err.message);
      });
  };

  return (
    <div className="admin-page container">
      <h2 className="section-heading">Administração de Poções</h2>
      <hr className="section-rule" />

      <div className="admin-grid">

        {/* ── Form ── */}
        <section className="admin-form-section glass-panel">
          <h3>Cadastrar Nova Poção</h3>
          <form className="admin-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nome da Poção</label>
              <input id="name" type="text" name="name" placeholder="Ex: Poção da Sorte" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="description">Descrição</label>
              <textarea id="description" name="description" rows="3" placeholder="Descreva os efeitos da poção..." value={formData.description} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="image">URL da Imagem</label>
              <input id="image" type="url" name="image" placeholder="https://..." value={formData.image} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="price">Preço (moedas)</label>
              <input id="price" type="number" name="price" placeholder="0" value={formData.price} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn-primary btn-full">Cadastrar Poção</button>
          </form>
        </section>

        {/* ── List ── */}
        <section className="admin-list-section glass-panel">
          <h3>Poções Cadastradas ({potions.length})</h3>
          <div className="admin-list">
            {potions.map(potion => (
              <div key={potion.id} className="admin-list-item">
                <img src={potion.image} alt={potion.name} className="admin-thumb" />
                <div className="admin-item-info">
                  <h4>{potion.name}</h4>
                  <span>{potion.price} moedas</span>
                </div>
                <button className="btn-danger" onClick={() => handleDeleteClick(potion.id)}>
                  Remover
                </button>
              </div>
            ))}
            {potions.length === 0 && <p className="empty-state">Nenhuma poção cadastrada.</p>}
          </div>
        </section>

      </div>

      <Modal
        isOpen={modalState.isOpen}
        title="Confirmar Remoção"
        message="Tem certeza que deseja remover esta poção do catálogo? Esta ação não pode ser desfeita."
        confirmText="Remover"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

export default AdminPage;
