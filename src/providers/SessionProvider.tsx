import { Alert, Button, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import type { Session } from "../types/session";
import sessionContext from "../contexts/SessionContext";
import { Navigate } from "react-router-dom";
import { fetchAPIFromBackendSingleWithErrorHandling } from "@/api";
const SessionLoading = () => {
    return <div>Loading who are you...</div>;
}
const SessionError = ({ error }: { error: Error }) => {
    return (
        <Stack spacing={2} sx={{ p: 2, maxWidth: 600, margin: "2rem auto" }}>
            <Alert severity="error">
                Error loading session: {error.message}
            </Alert>
            <Button variant="contained" onClick={() => window.location.reload()}>
                Retry
            </Button>
        </Stack>
    );
};
const SessionProvider = ({ children }: { children: React.ReactNode }) => {
    const [sessionLoading, setSessionLoading] = useState(true);
    const [session, setSession] = useState<Session | null>(null);
    const [sessionError, setSessionError] = useState<Error | null>(null);
    useEffect(() => {
        const fetchSession = async () => {
            setSessionLoading(true);
            setSessionError(null);
            try {
                const response = await fetchAPIFromBackendSingleWithErrorHandling<Session>('/user/me');
                if ('detail' in response) {
                    throw new Error(response.detail);
                }
                setSession(response.data);
            } catch (error) {
                setSession(null);
                console.error("Failed to fetch session:", error);
                setSessionError(error as Error);
            } finally {
                setSessionLoading(false);
            }
        };
        fetchSession();
    }, []);
    if (!session && !sessionLoading) {
        let path = encodeURIComponent(window.location.pathname + window.location.search);
        if (window.location.pathname.startsWith('/user/login')) {
            path = '/';
        }
        return <Navigate to={`/user/login?next=${path}`} replace />;
    }
    if (sessionLoading) {
        return <SessionLoading />;
    }
    if (sessionError) {
        return <SessionError error={sessionError} />;
    }
    return (
        <sessionContext.Provider value={session}>
            {children}
        </sessionContext.Provider>
    )
}
export default SessionProvider;