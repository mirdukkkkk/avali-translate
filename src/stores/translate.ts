import { create } from "zustand";

export interface TranslateState {
    content: string;
    setContent: (content: string) => void;
}

export const useTranslateStore = create<TranslateState>((set) => ({
    content: "",
    setContent: (content) => set(() => ({ content }))
}));
