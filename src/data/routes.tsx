import { NotFound, Translator } from "@pages";

export const routes = [
    {
        path: "/",
        element: <Translator />
    },
    {
        path: undefined,
        element: <NotFound />
    }
];
