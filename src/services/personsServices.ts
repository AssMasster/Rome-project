// src/services/personService.ts
import type { Person } from '../types/PersonType';

// Базовый URL — вынести в константу
const API_URL = 'http://localhost:3001';

// Получить всех персон
export const getPersons = async (): Promise<Person[]> => {
  const res = await fetch(`${API_URL}/persons`);
  if (!res.ok) throw new Error('Не удалось загрузить персон');
  return res.json();
};

// Получить персону по ID
export const getPersonById = async (id: number): Promise<Person> => {
  const res = await fetch(`${API_URL}/persons/${id}`);
  if (!res.ok) throw new Error(`Персона с ID ${id} не найдена`);
  return res.json();
};

// Создать новую персону
export const createPerson = async (person: Omit<Person, 'id'>): Promise<Person> => {
  const res = await fetch(`${API_URL}/persons`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(person),
  });
  if (!res.ok) throw new Error('Не удалось создать персону');
  return res.json();
};

// Обновить персону
export const updatePerson = async (id: number, person: Partial<Person>): Promise<Person> => {
  const res = await fetch(`${API_URL}/persons/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(person),
  });
  if (!res.ok) throw new Error('Не удалось обновить персону');
  return res.json();
};