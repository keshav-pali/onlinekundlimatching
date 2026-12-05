"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { BirthFormPayload } from "@/components/forms/KundliBirthForm";
import mockKundli from "@/data/mockKundli.json";

export interface SavedPerson extends BirthFormPayload {
  id: string;
  relation?: string;
}

export interface PlanetItem {
  name: string;
  sign: string;
  degree: number;
  house: number;
  nakshatra: string;
  isRetrograde?: boolean;
}

export interface KundliData {
  profile: {
    name: string;
    dob: string;
    time: string;
    place: string;
  };
  basicDetails: {
    lagna: string;
    lagnaDegree: number;
    rashi: string;
    nakshatra: string;
    nakshatraPada: number;
    tithi?: string;
    yoga?: string;
    karana?: string;
  };
  planets: PlanetItem[];
  dosha: {
    manglik: {
      isPresent: boolean;
      percentage?: number;
      description?: string;
    };
    kaalSarp?: {
      isPresent: boolean;
      type?: string;
    };
    sadeSati?: {
      isPresent: boolean;
      phase?: string;
    };
  };
  dasha?: {
    currentMahadasha?: string;
    currentAntardasha?: string;
    mahadashas?: {
      planet: string;
      startDate: string;
      endDate: string;
    }[];
  };
}

interface KundliContextType {
  profile: BirthFormPayload;
  setProfile: (p: BirthFormPayload) => void;
  kundli: KundliData;
  setKundli: (k: KundliData) => void;
  savedPeople: SavedPerson[];
  savePerson: (person: BirthFormPayload, relation?: string) => void;
  selectPerson: (id: string) => void;
  removePerson: (id: string) => void;
}

const DEFAULT_PROFILE: BirthFormPayload = {
  name: mockKundli.profile.name,
  gender: "Male",
  dob: mockKundli.profile.dob,
  time: mockKundli.profile.time,
  place: mockKundli.profile.place,
  latitude: 28.6139,
  longitude: 77.209,
  timezone: "5.5",
};

const INITIAL_PEOPLE: SavedPerson[] = [
  {
    id: "default-self",
    relation: "Self",
    ...DEFAULT_PROFILE,
  },
  {
    id: "sample-partner",
    relation: "Partner",
    name: "Ananya Sharma",
    gender: "Female",
    dob: "2001-05-18",
    time: "14:20",
    place: "Mumbai, Maharashtra, India",
    latitude: 19.076,
    longitude: 72.8777,
    timezone: "5.5",
  },
];

const KundliContext = createContext<KundliContextType | undefined>(undefined);

export function KundliProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<BirthFormPayload>(DEFAULT_PROFILE);
  const [kundli, setKundliState] = useState<KundliData>(mockKundli as KundliData);
  const [savedPeople, setSavedPeople] = useState<SavedPerson[]>(INITIAL_PEOPLE);

  useEffect(() => {
    try {
      const savedProf = localStorage.getItem("okm_active_profile");
      const savedKun = localStorage.getItem("okm_active_kundli");
      const peopleList = localStorage.getItem("okm_saved_people");
      if (savedProf) setProfileState(JSON.parse(savedProf));
      if (savedKun) setKundliState(JSON.parse(savedKun));
      if (peopleList) setSavedPeople(JSON.parse(peopleList));
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistPeople = (list: SavedPerson[]) => {
    setSavedPeople(list);
    try {
      localStorage.setItem("okm_saved_people", JSON.stringify(list));
    } catch {}
  };

  const setProfile = (p: BirthFormPayload) => {
    setProfileState(p);
    try {
      localStorage.setItem("okm_active_profile", JSON.stringify(p));
    } catch {}
    // Auto-update or append in savedPeople
    setSavedPeople((prev) => {
      const idx = prev.findIndex((item) => item.name.toLowerCase() === p.name.toLowerCase());
      const updated =
        idx >= 0
          ? prev.map((item, i) => (i === idx ? { ...item, ...p } : item))
          : [{ id: `person-${Date.now()}`, relation: "Saved", ...p }, ...prev];
      try {
        localStorage.setItem("okm_saved_people", JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const setKundli = (k: KundliData) => {
    setKundliState(k);
    try {
      localStorage.setItem("okm_active_kundli", JSON.stringify(k));
    } catch {}
  };

  const savePerson = (person: BirthFormPayload, relation = "Family") => {
    const newEntry: SavedPerson = { id: `person-${Date.now()}`, relation, ...person };
    const next = [newEntry, ...savedPeople.filter((x) => x.name.toLowerCase() !== person.name.toLowerCase())];
    persistPeople(next);
    setProfile(person);
    setKundli({
      ...kundli,
      profile: {
        name: person.name,
        dob: person.dob,
        time: person.time,
        place: person.place,
      },
    });
  };

  const selectPerson = (id: string) => {
    const found = savedPeople.find((p) => p.id === id);
    if (!found) return;
    const { id: _id, relation: _rel, ...birthData } = found;
    setProfileState(birthData);
    setKundli({
      ...kundli,
      profile: {
        name: birthData.name,
        dob: birthData.dob,
        time: birthData.time,
        place: birthData.place,
      },
    });
    try {
      localStorage.setItem("okm_active_profile", JSON.stringify(birthData));
    } catch {}
  };

  const removePerson = (id: string) => {
    if (savedPeople.length <= 1) return;
    persistPeople(savedPeople.filter((p) => p.id !== id));
  };

  return (
    <KundliContext.Provider
      value={{
        profile,
        setProfile,
        kundli,
        setKundli,
        savedPeople,
        savePerson,
        selectPerson,
        removePerson,
      }}
    >
      {children}
    </KundliContext.Provider>
  );
}

export function useKundli() {
  const ctx = useContext(KundliContext);
  if (!ctx) throw new Error("useKundli must be used inside KundliProvider");
  return ctx;
}
