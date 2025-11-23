import React, { createContext, useContext as useReactContext } from "react";
import { useLoginWithEmail, usePrivy } from "@privy-io/expo";
// TODO: Passkey authentication is currently disabled - not yet implemented for Android
// import {
//   useSignupWithPasskey,
//   useLoginWithPasskey,
// } from "@privy-io/expo/passkey";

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
  // TODO: Passkey authentication is currently disabled - not yet implemented for Android
  // const { loginWithPasskey: privyLoginWithPasskey } = useLoginWithPasskey();
  // const { signupWithPasskey: privySignupWithPasskey } = useSignupWithPasskey();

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

  // TODO: Passkey authentication is currently disabled - not yet implemented for Android
  // Uncomment and implement when Privy SDK supports Android passkey authentication
  const loginWithPasskey = async () => {
    throw new Error(
      "Passkey authentication is currently disabled. Please use email authentication instead."
    );

    // if (!isReady) {
    //   throw new Error("Privy is not ready yet");
    // }

    // if (user) {
    //   throw new Error("User is already authenticated");
    // }

    // try {
    //   await privyLoginWithPasskey({
    //     relyingParty: "neobank-passkeys-host.vercel.app",
    //   });
    // } catch (loginError: any) {
    //   // Check if error is "not yet implemented" from Privy SDK
    //   const errorMessage = loginError?.message || String(loginError) || "";
    //   const isNotImplemented =
    //     errorMessage.toLowerCase().includes("not yet implemented") ||
    //     errorMessage.toLowerCase().includes("not implemented") ||
    //     errorMessage.toLowerCase().includes("notimplemented");

    //   if (isNotImplemented) {
    //     throw new Error(
    //       "Passkey authentication is not yet supported on Android. Please use email authentication instead."
    //     );
    //   }

    //   // If login fails, try signup
    //   try {
    //     await privySignupWithPasskey({
    //       relyingParty: "neobank-passkeys-host.vercel.app",
    //     });
    //   } catch (signupError: any) {
    //     const signupErrorMessage =
    //       signupError?.message || String(signupError) || "";
    //     const isSignupNotImplemented =
    //       signupErrorMessage.toLowerCase().includes("not yet implemented") ||
    //       signupErrorMessage.toLowerCase().includes("not implemented") ||
    //       signupErrorMessage.toLowerCase().includes("notimplemented");

    //     if (isSignupNotImplemented) {
    //       throw new Error(
    //         "Passkey authentication is not yet supported on Android. Please use email authentication instead."
    //       );
    //     }

    //     console.error("Passkey authentication error:", signupError);
    //     throw signupError;
    //   }
    // }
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
