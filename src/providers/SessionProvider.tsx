import { useEffect, useState } from "react";
import type { Session } from "../types/session";
import sessionContext from "../contexts/SessionContext";
import { Navigate } from "react-router-dom";
import { fetchAPIFromBackendSingleWithErrorHandling } from "@/api";
import { Box, Typography, Button } from "@mui/material";
const SessionLoading = () => {
    return <div>Loading who are you...</div>;
}
const SessionError = ({ error }: { error: Error }) => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            gap={2}
        >
            <Typography variant="h5" color="error">
                Something went wrong
            </Typography>

            <Typography variant="body1">
                {error.message}
            </Typography>

            <Button
                variant="contained"
                onClick={() => window.location.reload()}
            >
                Retry
            </Button>
        </Box>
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

                // Only show error UI for real network issues
                if (error instanceof TypeError) {
                    setSessionError(error as Error);
                }
            } finally {
                setSessionLoading(false);
            }
        };
        fetchSession();
    }, []);
    if (sessionLoading) {
        return <SessionLoading />;
    }

    if (sessionError) {
        return <SessionError error={sessionError} />;
    }

    if (!session) {
        let path = encodeURIComponent(window.location.pathname + window.location.search);
        if (window.location.pathname.startsWith('/user/login')) {
            path = '/';
        }
        return <Navigate to={`/user/login?next=${path}`} replace />;
    }
    return (
        <sessionContext.Provider value={session}>
            {children}
        </sessionContext.Provider>
    )
}
export default SessionProvider;