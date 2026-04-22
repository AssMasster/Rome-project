import { useSuspenseQuery } from "@tanstack/react-query"
import { getPersons } from "../services/personsServices"

export const usePersons = () => {
    return useSuspenseQuery({
        queryKey: ['persons'],
        queryFn: getPersons,
    })
}