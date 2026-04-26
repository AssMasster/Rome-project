import { useSuspenseQuery } from "@tanstack/react-query"
import { getPersons } from "../services/personsServices"
import { PersonsSchema } from "../types"

export const usePersons = () => {
    return useSuspenseQuery({
        queryKey: ['persons'],
        queryFn: async () => {
            const data = await getPersons()
            return PersonsSchema.parse(data)
        },
    })
}