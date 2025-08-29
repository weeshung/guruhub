"use client";
import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Session } from "next-auth";

type SessionProps = {
    session: Session | null
    loading: boolean;
}

// Create context
export const SessionContext = createContext<SessionProps | null>(null);

// Provider
const XSessionProvider = ({ children, propsData }: { children: ReactNode; propsData: Session | null }) => {
    const [session, setSession] = useState<Session | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchSession() {
            setSession(propsData)
            setLoading(false)
        }

        fetchSession();
    }, [propsData]);

    return (
        <SessionContext.Provider value={{ session, loading }}>
            {children}
        </SessionContext.Provider>
    );
};

export const useXSession = () => {
    const context = useContext(SessionContext)
    if (!context) {
        throw new Error("useXSession must be used within a XSessionProvider");
    }
    return context
};

export default XSessionProvider;