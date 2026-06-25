import React, { useState } from 'react';
import Modal from './Modal';

function PotionCard({ potion }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="potion-card">
      <div className="potion-img-wrap">
        <img src={potion.image} alt={potion.name} className="potion-img" loading="lazy" />
      </div>
      <div className="potion-body">
        <h3 className="potion-name">{potion.name}</h3>
        <p className="potion-desc">{potion.description}</p>
        <div className="potion-bottom">
          <span className="potion-price">{potion.price} moedas</span>
          <button
            className="btn-buy"
            onClick={() => setIsModalOpen(true)}
          >
            Comprar
          </button>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        title="Em Desenvolvimento"
        message="A funcionalidade de compra ainda não foi implementada nesta entrega. Retorne em breve!"
        confirmText="Entendi"
        onConfirm={() => setIsModalOpen(false)}
        isAlert={true}
      />
    </div>
  );
}

export default PotionCard;
