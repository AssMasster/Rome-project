// src/hooks/usePersonById.ts
import { useSuspenseQuery } from "@tanstack/react-query";
import { getPersonById } from "../services/personsServices";

export const usePersonById = (id: number) => {
    return useSuspenseQuery({
        queryKey: ['person', id],
        queryFn: () => getPersonById(id),
    });
};