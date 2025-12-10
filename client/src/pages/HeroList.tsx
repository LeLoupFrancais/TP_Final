// client/src/pages/HeroList.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Hero {
  _id: string;
  nom: string;
  alias: string[];
  univers: string;
  pouvoirs: string[];
  imageUrl?: string;
  createdAt: string;
}

const HeroList: React.FC = () => {
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [searchNom, setSearchNom] = useState('');
  const [searchAlias, setSearchAlias] = useState('');
  const [universFilter, setUniversFilter] = useState('');
  const [sortOption, setSortOption] = useState('date-decroissante');

  useEffect(() => {
    const fetchHeroes = async () => {
      try {
        const params: any = {};
        if (searchNom) params.nom = searchNom;
        if (searchAlias) params.alias = searchAlias;
        if (universFilter) params.univers = universFilter;
        if (sortOption) params.tri = sortOption;

        const res = await axios.get('http://localhost:3000/api/heroes', { params });
        setHeroes(res.data);
      } catch (err) {
        console.error('Erreur lors de la récupération des héros', err);
      }
    };
    fetchHeroes();
  }, [searchNom, searchAlias, universFilter, sortOption]);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Liste des héros</h1>

      {/* Filtres */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Rechercher par nom..."
          value={searchNom}
          onChange={(e) => setSearchNom(e.target.value)}
          style={{ padding: '8px', flex: 1, minWidth: '200px' }}
        />
        <input
          type="text"
          placeholder="Rechercher par alias..."
          value={searchAlias}
          onChange={(e) => setSearchAlias(e.target.value)}
          style={{ padding: '8px', flex: 1, minWidth: '200px' }}
        />
        <select
          value={universFilter}
          onChange={(e) => setUniversFilter(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="">Tous les univers</option>
          <option value="Marvel">Marvel</option>
          <option value="DC">DC</option>
          <option value="Autre">Autre</option>
        </select>
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="date-decroissante">Date (récent d'abord)</option>
          <option value="date-croissante">Date (ancien d'abord)</option>
          <option value="alphabetique">Ordre alphabétique</option>
        </select>
      </div>

      {/* Liste des héros */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {heroes.map((hero) => (
          <div key={hero._id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <Link to={`/heroes/${hero._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              {hero.imageUrl && (
                <img
                  src={hero.imageUrl}
                  alt={hero.nom}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
              )}
              <div style={{ padding: '10px' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>{hero.nom}</h3>
                <p style={{ margin: '0 0 5px 0', color: '#666' }}>Univers: {hero.univers}</p>
                {hero.alias.length > 0 && (
                  <p style={{ margin: '0 0 5px 0', fontSize: '0.9em' }}>Alias: {hero.alias.join(', ')}</p>
                )}
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Lien pour ajouter un héros */}
      <div style={{ marginTop: '20px' }}>
        <Link to="/heroes/ajouter" style={{ padding: '10px 15px', background: '#007bff', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
          Ajouter un héros
        </Link>
      </div>
    </div>
  );
};

export default HeroList;
