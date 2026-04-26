import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Person, UpdatePerson } from "../types";
import { updatePerson as updatePersonService } from "../services/personsServices";
import { UpdatePersonSchema } from "../types/schemas";

export const useUpdatePerson = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdatePerson }) => {
      const validatedData = UpdatePersonSchema.parse(data);
      return updatePersonService(id, validatedData);
    },
    onSuccess: (updatedPerson) => {
      queryClient.setQueryData(['person', updatedPerson.id], updatedPerson);
      queryClient.setQueryData(['persons'], (old: Person[] | undefined) => {
        if (!old) return old;
        return old.map((p) => (p.id === updatedPerson.id ? updatedPerson : p));
      });
    },
    onError: (error: Error) => {
      console.error('Ошибка при обновлении персонажа:', error.message);
    }
  });
};