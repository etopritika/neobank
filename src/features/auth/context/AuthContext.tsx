import React, { createContext, useContext as useReactContext } from "react";
import { useLoginWithEmail, usePrivy } from "@privy-io/expo";
import {
  useSignupWithPasskey,
  useLoginWithPasskey,
} from "@privy-io/expo/passkey";

export interface AuthContextType {
  signOut: () => Promise<void>;
  sendEmailCode: (email: string) => Promise<void>;
  loginWithEmailCode: (code: string, email: string) => Promise<void>;
  loginWithPasskey: () => Promise<void>;
  isAuthenticated: boolean;
  isReady: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, logout, isReady } = usePrivy();
  const { sendCode, loginWithCode } = useLoginWithEmail();
  const { loginWithPasskey: privyLoginWithPasskey } = useLoginWithPasskey();
  const { signupWithPasskey: privySignupWithPasskey } = useSignupWithPasskey();

  const signOut = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const sendEmailCode = async (email: string) => {
    if (!isReady) {
      throw new Error("Privy is not ready yet");
    }

    if (user) {
      throw new Error("User is already authenticated");
    }

    try {
      await sendCode({ email });
    } catch (error) {
      console.error("Send email code error:", error);
      throw error;
    }
  };

  const loginWithEmailCode = async (code: string, email: string) => {
    if (!isReady) {
      throw new Error("Privy is not ready yet");
    }
    try {
      await loginWithCode({ code, email });
    } catch (error) {
      console.error("Login with email code error:", error);
      throw error;
    }
  };

  const loginWithPasskey = async () => {
    if (!isReady) {
      throw new Error("Privy is not ready yet");
    }

    if (user) {
      throw new Error("User is already authenticated");
    }

    try {
      // Try to login with existing passkey first
      await privyLoginWithPasskey({
        relyingParty: "neobank.app",
      });
    } catch (loginError) {
      // If login fails (e.g., no passkey exists), try to signup
      try {
        await privySignupWithPasskey({
          relyingParty: "neobank.app",
        });
      } catch (signupError) {
        console.error("Passkey authentication error:", signupError);
        throw signupError;
      }
    }
  };

  const value: AuthContextType = {
    signOut,
    sendEmailCode,
    loginWithEmailCode,
    loginWithPasskey,
    isAuthenticated: !!user,
    isReady,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useReactContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
