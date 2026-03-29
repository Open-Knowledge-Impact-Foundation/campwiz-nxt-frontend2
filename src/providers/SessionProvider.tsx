import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Session } from "../types/session";
import sessionContext from "../contexts/SessionContext";
import { Navigate } from "react-router-dom";

const SessionLoading = () => {
  return <div>Loading who are you...</div>;
};

const SessionError = ({ error }: { error: Error }) => {
  return <div>Error loading session: {error.message}</div>;
};

const SessionProvider = ({ children }: { children: ReactNode }) => {
  const [sessionLoading, setSessionLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [sessionError, setSessionError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchSession = async () => {
      setSessionLoading(true);
      setSessionError(null);

      try {
        const response = await fetch("/api/v2/user/me");

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: Session = await response.json();
        setSession(data);
      } catch (error) {
        console.error("Failed to fetch session:", error);
        setSession(null);
        setSessionError(error as Error);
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
    let path = encodeURIComponent(
      window.location.pathname + window.location.search
    );

    if (window.location.pathname.startsWith("/user/login")) {
      path = "/";
    }

    return <Navigate to={`/user/login?next=${path}`} replace />;
  }

  return (
    <sessionContext.Provider value={session}>
      {children}
    </sessionContext.Provider>
  );
};

export default SessionProvider;