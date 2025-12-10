// client/src/pages/HeroDetail.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link, useNavigate } from 'react-router-dom';

const HeroDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [hero, setHero] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/heroes/${id}`);
        setHero(res.data);
      } catch (err) {
        console.error('Erreur lors de la récupération du héros', err);
      }
    };
    fetchHero();
  }, [id]);

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/api/heroes/${id}`, {
        headers: { 'x-auth-token': localStorage.getItem('token') },
      });
      navigate('/heroes');
    } catch (err) {
      console.error('Erreur lors de la suppression', err);
    }
  };

  if (!hero) return <div>Chargement...</div>;

  return (
    <div>
      <h1>{hero.nom}</h1>
      {hero.imageUrl && <img src={hero.imageUrl} alt={hero.nom} style={{ maxWidth: '400px' }} />}
      <p>Univers: {hero.univers}</p>
      <p>Pouvoirs: {hero.pouvoirs.join(', ')}</p>
      <p>Description: {hero.description}</p>
      <div>
        <Link to={`/heroes/modifier/${hero._id}`}>Modifier</Link>
        <button onClick={handleDelete}>Supprimer</button>
      </div>
    </div>
  );
};

export default HeroDetail;
