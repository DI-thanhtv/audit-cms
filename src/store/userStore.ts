import { create } from "zustand";

interface User {
  id: string;
  age: number;
  updateAge: (age: number) => void;
}

export const userStore = create<User>((set) => ({
  id: "1a",
  age: 20,
  updateAge: (age: number) => {
    set({ age });
  },
}));
