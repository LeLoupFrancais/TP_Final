// client/src/pages/Connexion.tsx
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Connexion: React.FC = () => {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, motDePasse);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Mot de passe" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} required />
      <button type="submit">Se connecter</button>
    </form>
  );
};

export default Connexion;
