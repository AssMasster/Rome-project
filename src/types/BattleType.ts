import type { Person } from "./PersonType";

export interface Battle {
    id: number;
    name: string;
    years: string;
    description: string;
    participants: Array<Person>;
    image?: string;
}