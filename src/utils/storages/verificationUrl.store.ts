import { create } from "zustand";

export interface verfType {
    verificationUrl : string | null;
    setVerificationUrl : (url : string) => void;
}

export const verificationUrlStore = create<verfType>((set)  => {
    return {
        verificationUrl : null,
        setVerificationUrl : (url: string) => set({verificationUrl : url})
    }
}) 