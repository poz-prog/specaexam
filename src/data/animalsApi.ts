import type { Animal } from '../types/animal';

export async function getAnimals(): Promise<Animal[]> {
  try {
    const response = await fetch('/data/animals.json');
    
    if (!response.ok) {
      throw new Error(`Ошибка загрузки данных: ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('Получен некорректный формат данных (ожидался JSON)');
    }
    
    const data: Animal[] = await response.json();
    return data;
  } catch (error) {
    console.error('Не удалось загрузить список животных:', error);
    throw error;
  }
}
