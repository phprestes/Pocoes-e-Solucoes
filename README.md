
# 🧪🔮 Poções e Soluções

Este projeto é uma aplicação web completa para a loja "Poções e Soluções", criada de acordo com os requisitos da Atividade Prática 2.

<p align="center">
  <img alt="Disciplina" src="https://img.shields.io/badge/SCC0219-Introdu%C3%A7%C3%A3o%20ao%20Desenvolvimento%20Web-blue?style=for-the-badge">
  <img alt="Instituição" src="https://img.shields.io/badge/USP-Universidade%20de%20S%C3%A3o%20Paulo-orange?style=for-the-badge">
</p>

> 📚 **Disciplina:** SCC0219 - Introdução ao Desenvolvimento Web <br>
> 👩‍🏫 **Professora:** Bruna Carolina Rodrigues da Cunha <br>
> 🏛️ **Instituição:** USP - Universidade de São Paulo

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=Sequelize&logoColor=white" alt="Sequelize" />
</p>

## 📋 Requisitos

- **Node.js** (v18 ou superior recomendado)
- **npm** (gerenciador de pacotes)

## 🚀 Como Executar

O projeto é dividido em duas partes: o **Backend** (API e banco de dados) e o **Frontend** (Interface do usuário). Você precisará de dois terminais abertos para rodar ambos simultaneamente.

### 1. Iniciando o Backend

O backend utiliza Express, Sequelize e um banco SQLite configurado em memória (os dados são resetados ao reiniciar o servidor).

Abra um terminal e navegue até a pasta `backend`:

```bash
cd backend
npm install
npm run dev
```

*O servidor estará rodando em `http://localhost:3001` e o banco será populado automaticamente com os dados iniciais das poções.*

### 2. Iniciando o Frontend

O frontend utiliza React, construído com Vite, contendo todas as customizações visuais solicitadas.

Abra um **novo** terminal (mantenha o terminal do backend rodando) e navegue até a pasta `frontend`:

```bash
cd frontend
npm install
npm run dev
```

*A aplicação frontend estará rodando em `http://localhost:5173` e se comunicando com o backend para consumir a API REST.*

## 📂 Estrutura do Projeto

- `/backend`: Contém a API com rotas para gerenciar poções (`GET`, `POST`, `DELETE`), rotas de autenticação (JWT), o modelo de dados do Sequelize e o script de inicialização do banco SQLite em memória.
- `/frontend`: Aplicação React que contém a navegação principal (Cliente e Admin), consumo de API via `fetch`, gerenciamento de rotas com React Router e CSS global com tema escuro elegante e tipografia "Gill Sans".

## ✨ Funcionalidades Implementadas

- **Página do Cliente**: Histórico da loja, listagem dinâmica de poções, botão de compra e informações de contato no rodapé.
- **Página de Administração**: Sistema de login (credenciais iniciais: `admin` / `admin123`) com proteção de rotas.
- **Gerenciamento de Poções**: Adicionar novas poções e remover poções existentes dinamicamente pelo painel admin.
- **Design Web**: Responsivo, tema escuro sofisticado e tipografia clássica ("Gill Sans") conforme as preferências da cliente Annabelle Merigold.
