import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateBattle as updateBattleService } from "../services/battleServices"
import { UpdateBattleSchema } from "../types/schemas";
import type { Battle, UpdateBattle } from "../types";

export const useUpdateBattle = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({id, data}: {id: number; data: UpdateBattle}) => {
            const validatedData = UpdateBattleSchema.parse(data)
            return updateBattleService(id, validatedData)
        },
        onSuccess: (updatedBattle) => {
            queryClient.setQueryData(['battle', updatedBattle.id], updatedBattle)

            queryClient.setQueryData(['battles'], (old: Battle[] | undefined) => {
                if (!old) return old
                return old.map((b) => (b.id === updatedBattle.id ? updatedBattle : b))
            })
        },
        onError:(error: Error) => {
            console.error('Ошибка при обновлении персонажа:', error.message)
        }
    })
}