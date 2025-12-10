// client/src/pages/HeroForm.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const HeroForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [hero, setHero] = useState({
    nom: '',
    alias: [] as string[],
    univers: '',
    pouvoirs: [] as string[],
    description: '',
    imageUrl: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      const fetchHero = async () => {
        try {
          const res = await axios.get(`http://localhost:3000/api/heroes/${id}`);
          setHero({
            ...res.data,
            pouvoirs: res.data.pouvoirs.join(', '),
          });
        } catch (err) {
          console.error('Erreur lors de la récupération du héros', err);
        }
      };
      fetchHero();
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setHero({ ...hero, [name]: value });
  };

  const handleAliasChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHero({ ...hero, alias: e.target.value.split(',').map((a) => a.trim()) });
  };

  const handlePouvoirsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHero({ ...hero, pouvoirs: e.target.value.split(',').map((p) => p.trim()) });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('nom', hero.nom);
      formData.append('univers', hero.univers);
      formData.append('pouvoirs', hero.pouvoirs.join(','));
      formData.append('description', hero.description);
      if (imageFile) {
        formData.append('image', imageFile);
      }

      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'x-auth-token': token,
          'Content-Type': 'multipart/form-data',
        },
      };

      if (id) {
        await axios.put(`http://localhost:3000/api/heroes/${id}`, formData, config);
      } else {
        await axios.post('http://localhost:3000/api/heroes', formData, config);
      }
      navigate('/heroes');
    } catch (err) {
      console.error('Erreur lors de l\'enregistrement', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Alias (séparés par des virgules)</label>
        <input
          type="text"
          name="alias"
          value={hero.alias.join(', ')}
          onChange={handleAliasChange}
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          placeholder="Ex: Spider-Man, Homme-Araignée"
        />
      </div>
      <input name="nom" value={hero.nom} onChange={handleChange} placeholder="Nom" required />
      <select name="univers" value={hero.univers} onChange={handleChange} required>
        <option value="">Sélectionner un univers</option>
        <option value="Marvel">Marvel</option>
        <option value="DC">DC</option>
      </select>
      <input
        name="pouvoirs"
        value={hero.pouvoirs.join(', ')}
        onChange={handlePouvoirsChange}
        placeholder="Pouvoirs (séparés par des virgules)"
      />
      <textarea name="description" value={hero.description} onChange={handleChange} placeholder="Description" required />
      <input type="file" name="image" onChange={handleImageChange} />
      {hero.imageUrl && <img src={hero.imageUrl} alt="Aperçu" style={{ maxWidth: '200px' }} />}
      <button type="submit">{id ? 'Mettre à jour' : 'Ajouter'}</button>
    </form>
  );
};

export default HeroForm;
