"use client";
import { createContext, useState, useEffect } from "react";
import client from "@/app/api/client";

const AuthContext = createContext(null);

// Checks if the user is logged in

const AuthProvider = ({ children }) => {
  const [user, SetUser] = useState(null);
  const [loading, SetLoading] = useState(true);

  useEffect(() => {
    client.auth.getSession().then(({ data }) => {
      SetUser(data?.session?.user || null);
      SetLoading(false);
    });

    const { data: listner } = client.auth.onAuthStateChange((e, session) => {
      SetUser(session?.user || null);
    });

    return () => {
      listner.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export { AuthContext, AuthProvider };
