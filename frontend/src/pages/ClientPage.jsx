import React, { useEffect, useState } from 'react';
import PotionCard from '../components/PotionCard';

function ClientPage() {
  const [potions, setPotions] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/potions')
      .then(res => res.json())
      .then(data => setPotions(data))
      .catch(err => console.error('Error fetching potions:', err));
  }, []);

  return (
    <div className="client-page container">

      {/* ── Hero ── */}
      <section className="hero glass-panel">
        <h1>Poções e Soluções</h1>
        <p className="hero-subtitle">
          As melhores e mais raras poções do mundo mágico, destiladas com ingredientes puros desde 1867.
        </p>
        <hr className="hero-divider" />
      </section>

      {/* ── History ── */}
      <section className="section">
        <h2 className="section-heading">Nossa História</h2>
        <hr className="section-rule" />
        <div className="history glass-panel">
          <div className="history-body">
            <p className="history-text">
              Fundada em <strong>1867</strong> por Annabelle Merigold, a <em>Poções e Soluções</em> nasceu
              como uma modesta botica no Beco da Última Saída. Com mais de um século e meio de tradição,
              nossas poções são destiladas com os ingredientes mais puros e raros encontrados nos confins
              do mundo mágico. Gerações de bruxos confiaram em nossas fórmulas para curar, encantar e
              transformar. Após a pandemia de COVID-19, decidimos levar nossa magia ao mundo digital.
            </p>
            <img
              src="https://static.wikia.nocookie.net/the-owl-house/images/1/1a/Night_Market_-_001.jpg/revision/latest/smart/width/400/height/225?cb=20211126183134"
              alt="Interior da loja Poções e Soluções"
              className="history-img"
            />
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section className="section">
        <h2 className="section-heading">Poções Disponíveis</h2>
        <hr className="section-rule" />
        <div className="products-grid">
          {potions.map(potion => (
            <PotionCard key={potion.id} potion={potion} />
          ))}
        </div>
        {potions.length === 0 && (
          <p className="empty-state">Nenhuma poção disponível no momento.</p>
        )}
      </section>
    </div>
  );
}

export default ClientPage;
