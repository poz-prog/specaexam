import type { Animal, AnimalType, Gender, Status } from '../types/animal';

interface AnimalCardProps {
  animal: Animal;
  onClick: () => void;
}

export const AnimalCard = ({ animal, onClick }: AnimalCardProps) => {
  const getAgeString = (age: number) => {
    if (age < 1) {
      const months = Math.round(age * 12);
      if (months === 1) return '1 месяц';
      if (months >= 2 && months <= 4) return `${months} месяца`;
      return `${months} месяцев`;
    }

    const lastDigit = age % 10;
    const lastTwo = age % 100;

    if (lastTwo >= 11 && lastTwo <= 14) return `${age} лет`;
    if (lastDigit === 1) return `${age} год`;
    if (lastDigit >= 2 && lastDigit <= 4) return `${age} года`;
    return `${age} лет`;
  };

  const typeMap: Record<AnimalType, string> = {
    cat: 'Кошка',
    dog: 'Собака',
    other: 'Другое',
  };

  const genderMap: Record<Gender, string> = {
    male: 'Мальчик',
    female: 'Девочка',
  };

  const statusMap: Record<Status, string> = {
    available: 'Доступно',
    reserved: 'Зарезервировано',
    adopted: 'Пристроено',
  };

  return (
    <div className="animal-card" onClick={onClick} role="button" tabIndex={0}>
      <img 
        src={animal.image} 
        alt={animal.name} 
        onError={(e) => {
          e.currentTarget.src = 'https://via.placeholder.com/400x400?text=No+Image';
        }}
      />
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
