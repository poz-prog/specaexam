import { useEffect, useState, useMemo } from 'react';
import { getAnimals } from './data/animalsApi';
import type { Animal, AnimalType } from './types/animal';
import { AnimalCard } from './components/AnimalCard';
import { AnimalDetails } from './components/AnimalDetails';
import './App.css';

type TypeFilter = 'all' | AnimalType;
type AgeFilter = 'all' | 'under1' | '1to5' | 'over5';

function App() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [ageFilter, setAgeFilter] = useState<AgeFilter>('all');
  
  const [view, setView] = useState<'catalog' | 'details'>('catalog');
  const [selectedAnimalId, setSelectedAnimalId] = useState<number | null>(null);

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

  const filteredAnimals = useMemo(() => {
    return animals.filter((animal) => {
      const matchesType = typeFilter === 'all' || animal.type === typeFilter;
      
      let matchesAge = true;
      if (ageFilter === 'under1') matchesAge = animal.age < 1;
      else if (ageFilter === '1to5') matchesAge = animal.age >= 1 && animal.age <= 5;
      else if (ageFilter === 'over5') matchesAge = animal.age > 5;
      
      return matchesType && matchesAge;
    });
  }, [animals, typeFilter, ageFilter]);

  const handleAnimalClick = (id: number) => {
    setSelectedAnimalId(id);
    setView('details');
  };

  const handleBack = () => {
    setView('catalog');
    setSelectedAnimalId(null);
  };

  const selectedAnimal = animals.find((a) => a.id === selectedAnimalId);

  if (view === 'details' && selectedAnimal) {
    return <AnimalDetails animal={selectedAnimal} onBack={handleBack} />;
  }

  return (
    <>
      <h1>Каталог животных</h1>
      
      <div className="filters">
        <div className="filter-group">
          <label htmlFor="type-filter">Вид:</label>
          <select id="type-filter" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}>
            <option value="all">Все</option>
            <option value="cat">Кошки</option>
            <option value="dog">Собаки</option>
            <option value="other">Другие</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="age-filter">Возраст:</label>
          <select id="age-filter" value={ageFilter} onChange={(e) => setAgeFilter(e.target.value as AgeFilter)}>
            <option value="all">Любой</option>
            <option value="under1">До 1 года</option>
            <option value="1to5">От 1 до 5 лет</option>
            <option value="over5">Старше 5 лет</option>
          </select>
        </div>
      </div>
      
      {loading && <div className="message">Загрузка данных...</div>}
      
      {error && <div className="message error">Ошибка: {error}</div>}
      
      {!loading && !error && (
        filteredAnimals.length > 0 ? (
          <div className="animal-grid">
            {filteredAnimals.map((animal) => (
              <AnimalCard key={animal.id} animal={animal} onClick={() => handleAnimalClick(animal.id)} />
            ))}
          </div>
        ) : (
          <div className="message">Животные не найдены</div>
        )
      )}
    </>
  );
}

export default App;
