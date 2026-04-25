import { z } from 'zod'

// Общая схема для базовых полей 
const BaseSchema = z.object({
    id: z.number().int().positive(),
})

//Схема персоны
export const PersonSchema = BaseSchema.extend({
  name: z.string().min(1, 'Имя обязательно'),
  years: z.string().min(1, 'Годы жизни обязательны'),
  politicalSide: z.enum(['популяры', 'оптиматы']),
  description: z.string().min(10, 'Описание должно быть не менее 10 символов'),
  image: z.string().optional(),
});

export type Person = z.infer<typeof PersonSchema>

// Схема битвы
export const BattleSchema = BaseSchema.extend({
    name: z.string().min(3, 'Название битвы обяхательно'),
    years: z.string().min(3, 'Годы битвы обязательны'),
    image: z.string().optional(),
    description: z.string().min(10, 'Описание должно быть не менее 10 символов'),
    participants: z.array(PersonSchema.pick({id: true, name: true})).optional().default([]),
})

export type Battle = z.infer<typeof BattleSchema>

// Массивы
export const PersonsSchema = z.array(PersonSchema);
export const BattlesSchema = z.array(BattleSchema);

// Схемы для обновления (частичные)
export const UpdatePersonSchema = PersonSchema.partial().omit({ id: true });
export type UpdatePerson = z.infer<typeof UpdatePersonSchema>;

export const UpdateBattleSchema = BattleSchema.partial().omit({ id: true });
export type UpdateBattle = z.infer<typeof UpdateBattleSchema>;