import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateBattle as updateBattleService } from "../services/battleServices"
import type { Battle } from "../types"

export const useUpdateBattle = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (battle: Battle) => updateBattleService(battle.id, battle),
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