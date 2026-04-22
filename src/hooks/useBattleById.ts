// src/hooks/useBattleById.ts
import { useSuspenseQuery } from "@tanstack/react-query";
import { getBattleById } from "../services/battleServices";

export const useBattleById = (id: number) => {
    return useSuspenseQuery({
        queryKey: ['battle', id],
        queryFn: () => getBattleById(id),
    });
};