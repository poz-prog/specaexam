import type { Animal } from '../types/animal';

export async function getAnimals(): Promise<Animal[]> {
  try {
    const response = await fetch('/data/animals.json');
    
    if (!response.ok) {
      throw new Error(`Ошибка загрузки данных: ${response.statusText}`);
    }
    
    const data: Animal[] = await response.json();
    return data;
  } catch (error) {
    console.error('Не удалось загрузить список животных:', error);
    throw error;
  }
}
