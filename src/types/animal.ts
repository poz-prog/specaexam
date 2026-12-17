export type AnimalType = 'cat' | 'dog' | 'other';
export type Gender = 'male' | 'female';
export type Status = 'available' | 'reserved' | 'adopted';

export interface Animal {
  id: number;
  name: string;
  type: AnimalType;
  age: number;
  gender: Gender;
  image: string;
  description: string;
  status: Status;
}
