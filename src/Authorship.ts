import { createContext } from "react";

export type CopyRight = {
    startYear: number,
    endYear?: number,
};

type AuthorshipContextType = Readonly<{
    author: string,
    copyright: CopyRight,
    affiliation: string,
    title: string,
    major?: string,
}>;

export const AuthorshipContext = createContext<AuthorshipContextType>({
    author: "",
    copyright: {
        startYear: new Date().getFullYear(),
    },
    affiliation: "",
    title: "",
});