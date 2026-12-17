import { Animal } from '../types/animal';

export const AnimalCard = ({ animal }: { animal: Animal }) => {
  const getAgeString = (age: number) => {
    const lastDigit = age % 10;
    const lastTwo = age % 100;

    if (lastTwo >= 11 && lastTwo <= 14) return `${age} лет`;
    if (lastDigit === 1) return `${age} год`;
    if (lastDigit >= 2 && lastDigit <= 4) return `${age} года`;
    return `${age} лет`;
  };

  const typeMap: Record<string, string> = {
    cat: 'Кошка',
    dog: 'Собака',
    other: 'Другое',
  };

  const genderMap: Record<string, string> = {
    male: 'Мальчик',
    female: 'Девочка',
  };

  const statusMap: Record<string, string> = {
    available: 'Доступно',
    reserved: 'Зарезервировано',
    adopted: 'Пристроено',
  };

  return (
    <div className="animal-card">
      <img src={animal.image} alt={animal.name} />
      <div className="card-content">
        <h3>{animal.name}</h3>
        <p><strong>Вид:</strong> {typeMap[animal.type]}</p>
        <p><strong>Возраст:</strong> {getAgeString(animal.age)}</p>
        <p><strong>Пол:</strong> {genderMap[animal.gender]}</p>
        <p className="description">{animal.description}</p>
        <span className={`status ${animal.status}`}>{statusMap[animal.status]}</span>
      </div>
    </div>
  );
};
