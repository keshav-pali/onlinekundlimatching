export interface PlanetPosition {
  name: string;
  sign: string;
  house: number;
  degree: number;
  nakshatra: string;
  isRetrograde?: boolean;
}

export interface KundliResponse {
  status: string;
  profile: {
    name: string;
    dob: string;
    time: string;
    place: string;
    latitude: number;
    longitude: number;
    timezone: string;
  };
  basicDetails: {
    lagna: string;
    lagnaDegree: number;
    rashi: string;
    nakshatra: string;
    nakshatraPada: number;
  };
  planets: PlanetPosition[];
  dosha: {
    manglik: {
      isPresent: boolean;
      marsHouse: number;
      description: string;
    };
  };
}
