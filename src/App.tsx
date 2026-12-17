import { useEffect, useState } from 'react';
import { getAnimals } from './data/animalsApi';
import { Animal } from './types/animal';
import { AnimalCard } from './components/AnimalCard';
import './App.css';

function App() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAnimals()
      .then((data) => {
        setAnimals(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Произошла неизвестная ошибка');
        setLoading(false);
      });
  }, []);

  return (
    <div className="catalog-container">
      <h1>Каталог животных</h1>
      
      {loading && <div className="message">Загрузка данных...</div>}
      
      {error && <div className="message error">Ошибка: {error}</div>}
      
      {!loading && !error && (
        <div className="animal-grid">
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
