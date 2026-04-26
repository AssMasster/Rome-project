// src/hooks/useBattleById.ts
import { useSuspenseQuery } from "@tanstack/react-query";
import { getBattleById } from "../services/battleServices";
import { BattleSchema } from "../types/schemas";

export const useBattleById = (id: number) => {
    return useSuspenseQuery({
        queryKey: ['battle', id],
        queryFn: async () => {
            const data = await getBattleById(id);
            return BattleSchema.parse(data);
        }
    });
};