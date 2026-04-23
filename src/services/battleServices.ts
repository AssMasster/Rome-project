// src/services/battleServices.ts
import type { Battle } from '../types/BattleType';

// Базовый URL — вынести в константу
const API_URL = 'http://localhost:3001';

// Получить все битвы
export const getBattles = async (): Promise<Battle[]> => {
  const res = await fetch(`${API_URL}/battles`);
  if (!res.ok) throw new Error('Не удалось загрузить битвы');
  return res.json();
};

// Получить битву по ID
export const getBattleById = async (id: number): Promise<Battle> => {
  const res = await fetch(`${API_URL}/battles/${id}`);
  if (!res.ok) throw new Error(`Битва с ID ${id} не найдена`);
  return res.json();
};

// Создать новую битву
export const createBattle = async (battle: Omit<Battle, 'id'>): Promise<Battle> => {
  const res = await fetch(`${API_URL}/battles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(battle),
  });
  if (!res.ok) throw new Error('Не удалось создать битву');
  return res.json();
};

// Обновить битву
export const updateBattle = async (id: number, battle: Partial<Battle>): Promise<Battle> => {
  const res = await fetch(`${API_URL}/battles/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(battle),
  });
  if (!res.ok) throw new Error('Не удалось обновить битву');
  return res.json();
};