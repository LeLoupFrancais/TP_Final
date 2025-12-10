// client/src/pages/Inscription.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Inscription: React.FC = () => {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [role, setRole] = useState<'admin' | 'éditeur'>('éditeur');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/auth/inscription', { nom, email, motDePasse, role });
      navigate('/connexion');
    } catch (err) {
      alert('Erreur lors de l\'inscription');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Mot de passe" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} required />
      <select value={role} onChange={(e) => setRole(e.target.value as 'admin' | 'éditeur')}>
        <option value="éditeur">Éditeur</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit">S'inscrire</button>
    </form>
  );
};

export default Inscription;
