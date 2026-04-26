// src/hooks/usePersonById.ts
import { useSuspenseQuery } from "@tanstack/react-query";
import { getPersonById } from "../services/personsServices";
import { PersonSchema } from "../types/schemas";

export const usePersonById = (id: number) => {
    return useSuspenseQuery({
        queryKey: ['person', id],
        queryFn: async () => {
            const data = await getPersonById(id);
            return PersonSchema.parse(data);
        }
    });
};