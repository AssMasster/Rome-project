import { useSuspenseQuery } from "@tanstack/react-query"
import { getBattles } from "../services/battleServices"
import { BattlesSchema } from "../types/schemas"

export const useBattles = () => {
    return useSuspenseQuery({
        queryKey: ['battles'],
        queryFn: async () => {
            const data = await getBattles()
            return BattlesSchema.parse(data)
        },
    })
}