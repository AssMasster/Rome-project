import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Person } from "../types"
import {updatePerson as updatePersonService} from "../services/personsServices" 

export const useUpdatePerson = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (person: Person) => updatePersonService(person.id, person),
        onSuccess: (updatedPerson) => {
            queryClient.setQueryData(['person', updatedPerson.id], updatedPerson)

            queryClient.setQueryData(['persons'], (old: Person[] | undefined) => {
                if (!old) return old
                return old.map((p) => (p.id === updatedPerson.id ? updatedPerson : p))
            })
        },
        onError:(error: Error) => {
            console.error('Ошибка при обновлении персонажа:', error.message)
        }
    })
}