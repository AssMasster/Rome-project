import { useSuspenseQuery } from "@tanstack/react-query"
import { getBattles } from "../services/battleServices"

export const useBattles = () => {
    return useSuspenseQuery({
        queryKey: ['battles'],
        queryFn: getBattles,
    })
}