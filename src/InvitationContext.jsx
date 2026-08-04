import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  defaultInvitationData,
  cloneInvitationData,
} from "./data/invitationData";

const InvitationContext = createContext(null);
const STORAGE_KEY = "wedding_invitation_settings";

export const InvitationProvider = ({ children }) => {
  const [invitationData, setInvitationData] = useState(() => {
    if (typeof window === "undefined")
      return cloneInvitationData(defaultInvitationData);

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return cloneInvitationData(defaultInvitationData);

    try {
      return {
        ...cloneInvitationData(defaultInvitationData),
        ...JSON.parse(saved),
      };
    } catch (error) {
      console.error("Failed to parse invitation settings", error);
      return cloneInvitationData(defaultInvitationData);
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(invitationData));
  }, [invitationData]);

  const updateInvitationData = (updater) => {
    setInvitationData((current) => {
      const next = typeof updater === "function" ? updater(current) : updater;
      return cloneInvitationData(next);
    });
  };

  const resetInvitationData = () => {
    const fresh = cloneInvitationData(defaultInvitationData);
    setInvitationData(fresh);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  };

  const value = useMemo(
    () => ({
      invitationData,
      updateInvitationData,
      resetInvitationData,
    }),
    [invitationData],
  );

  return (
    <InvitationContext.Provider value={value}>
      {children}
    </InvitationContext.Provider>
  );
};

export const useInvitation = () => {
  const context = useContext(InvitationContext);

  if (!context) {
    throw new Error("useInvitation must be used within InvitationProvider");
  }

  return context;
};
