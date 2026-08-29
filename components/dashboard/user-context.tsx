"use client";

import React, { createContext, useContext, useState } from "react";

export type StudentType = "student" | "free_candidate" | null;

export interface User {
    avatar: string | null;

    id: string;
    email: string;

    fullName: string | null;
    birthDate: string | null;

    wilaya: string | null;
    baladia: string | null;

    specialty: string | null;
    studentType: StudentType;

    profileCompleted: boolean;
}

interface UserContextType {
    user: User;
    updateUser: (data: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
    initialUser: User;
    children: React.ReactNode;
}

export function UserProvider({
    initialUser,
    children,
}: UserProviderProps) {
    const [user, setUser] = useState<User>(initialUser);

    const updateUser = (data: Partial<User>) => {
        setUser((previous) => ({
            ...previous,
            ...data,
        }));
    };

    return (
        <UserContext.Provider value={{ user, updateUser }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error(
            "useUser must be used inside UserProvider"
        );
    }

    return context;
}