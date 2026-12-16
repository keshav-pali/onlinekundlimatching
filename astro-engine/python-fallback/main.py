from fastapi import FastAPI
from pydantic import BaseModel
import swisseph as swe
from datetime import datetime, timedelta
import pytz

app = FastAPI(title="OnlineKundliMatching Engine")

# Set Vedic Sidereal Mode (Lahiri Ayanamsa)
swe.set_sid_mode(swe.SIDM_LAHIRI)

SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
]

NAKSHATRAS = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
    "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
    "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta",
    "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
]

PLANETS = {
    "Sun": swe.SUN,
    "Moon": swe.MOON,
    "Mars": swe.MARS,
    "Mercury": swe.MERCURY,
    "Jupiter": swe.JUPITER,
    "Venus": swe.VENUS,
    "Saturn": swe.SATURN,
    "Rahu": swe.MEAN_NODE
}

class BirthInput(BaseModel):
    name: str
    dob: str          # YYYY-MM-DD
    time: str         # HH:MM:SS
    place: str
    latitude: float
    longitude: float
    timezone: str = "Asia/Kolkata"

def get_julian_day(dob: str, time_str: str, tz_name: str) -> float:
    local_tz = pytz.timezone(tz_name)
    dt_local = local_tz.localize(datetime.strptime(f"{dob} {time_str}", "%Y-%m-%d %H:%M:%S"))
    dt_utc = dt_local.astimezone(pytz.UTC)
    hour_decimal = dt_utc.hour + dt_utc.minute / 60.0 + dt_utc.second / 3600.0
    return swe.julday(dt_utc.year, dt_utc.month, dt_utc.day, hour_decimal)

def jd_to_local_dt(jd_val: float, tz_name: str) -> datetime:
    year, month, day, hour_float = swe.revjul(jd_val, swe.GREG_CAL)
    hours = int(hour_float)
    rem_min = (hour_float - hours) * 60.0
    minutes = int(rem_min)
    seconds = int(round((rem_min - minutes) * 60.0))
    if seconds == 60:
        seconds = 0
        minutes += 1
    if minutes == 60:
        minutes = 0
        hours += 1
    dt_utc = datetime(year, month, day, tzinfo=pytz.UTC) + timedelta(hours=hours, minutes=minutes, seconds=seconds)
    return dt_utc.astimezone(pytz.timezone(tz_name))

def get_nakshatra(deg: float):
    nak_len = 360.0 / 27.0
    idx = int((deg % 360.0) // nak_len)
    pada = int(((deg % 360.0) % nak_len) // (nak_len / 4.0)) + 1
    return NAKSHATRAS[idx], pada

@app.post("/api/kundli")
def generate_kundli(data: BirthInput):
    jd = get_julian_day(data.dob, data.time, data.timezone)
    flags = swe.FLG_SWIEPH | swe.FLG_SIDEREAL | swe.FLG_SPEED

    # Calculate Ascendant (Lagna)
    _, ascmc = swe.houses_ex(jd, data.latitude, data.longitude, b'P', flags)
    lagna_deg = ascmc[0] % 360.0
    lagna_sign_idx = int(lagna_deg // 30)

    planet_list = []
    moon_deg = 0.0
    mars_house = 1

    for name, pid in PLANETS.items():
        pos, _ = swe.calc_ut(jd, pid, flags)
        lon = pos[0] % 360.0
        speed = pos[3]
        sign_idx = int(lon // 30)
        house = ((sign_idx - lagna_sign_idx) % 12) + 1
        nak, _ = get_nakshatra(lon)

        if name == "Moon":
            moon_deg = lon
        if name == "Mars":
            mars_house = house

        planet_list.append({
            "name": name,
            "sign": SIGNS[sign_idx],
            "house": house,
            "degree": round(lon % 30, 2),
            "nakshatra": nak,
            "isRetrograde": speed < 0 if name != "Rahu" else True
        })

    # Add Ketu (180 degrees opposite Rahu)
    rahu = next(p for p in planet_list if p["name"] == "Rahu")
    rahu_full_deg = (SIGNS.index(rahu["sign"]) * 30) + rahu["degree"]
    ketu_deg = (rahu_full_deg + 180) % 360
    ketu_sign_idx = int(ketu_deg // 30)
    ketu_nak, _ = get_nakshatra(ketu_deg)
    planet_list.append({
        "name": "Ketu",
        "sign": SIGNS[ketu_sign_idx],
        "house": ((ketu_sign_idx - lagna_sign_idx) % 12) + 1,
        "degree": round(ketu_deg % 30, 2),
        "nakshatra": ketu_nak,
        "isRetrograde": True
    })

    moon_sign = SIGNS[int(moon_deg // 30)]
    moon_nak, moon_pada = get_nakshatra(moon_deg)
    is_manglik = mars_house in [1, 2, 4, 7, 8, 12]

    return {
        "status": "success",
        "profile": data.dict(),
        "basicDetails": {
            "lagna": SIGNS[lagna_sign_idx],
            "lagnaDegree": round(lagna_deg % 30, 2),
            "rashi": moon_sign,
            "nakshatra": moon_nak,
            "nakshatraPada": moon_pada
        },
        "planets": planet_list,
        "dosha": {
            "manglik": {
                "isPresent": is_manglik,
                "marsHouse": mars_house,
                "description": f"Mars is placed in House {mars_house}."
            }
        }
    }

# --- 1. ASHTAKOOTA KUNDLI MATCHING (36 GUNA) ---
class MatchingInput(BaseModel):
    boy: BirthInput
    girl: BirthInput

VARNA_MAP = [1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0] # 0=Shudra, 1=Brahmin, 2=Kshatriya, 3=Vaishya
VASHYA_MAP = [1, 1, 0, 2, 3, 0, 0, 4, 1, 2, 0, 2]
GANA_NAK = [0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0] # 0=Deva, 1=Manushya, 2=Rakshasa
NADI_NAK = [0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2] # 0=Adi, 1=Madhya, 2=Antya
SIGN_LORDS = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4] # Sun=0, Moon=1, Mars=2, Merc=3, Jup=4, Ven=5, Sat=6

def get_moon_info(b: BirthInput):
    jd = get_julian_day(b.dob, b.time, b.timezone)
    flags = swe.FLG_SWIEPH | swe.FLG_SIDEREAL
    pos, _ = swe.calc_ut(jd, swe.MOON, flags)
    lon = pos[0] % 360.0
    sign_idx = int(lon // 30)
    nak_idx = int(lon // (360.0 / 27.0))
    return lon, sign_idx, nak_idx

@app.post("/api/matching")
def match_kundli(data: MatchingInput):
    b_kundli = generate_kundli(data.boy)
    g_kundli = generate_kundli(data.girl)
    _, b_sign, b_nak = get_moon_info(data.boy)
    _, g_sign, g_nak = get_moon_info(data.girl)

    varna = 1.0 if VARNA_MAP[b_sign] >= VARNA_MAP[g_sign] else 0.0
    vashya = 2.0 if b_sign == g_sign else (1.0 if abs(VASHYA_MAP[b_sign] - VASHYA_MAP[g_sign]) <= 1 else 0.0)
    tara = 3.0 if ((abs(b_nak - g_nak) % 9) in [0, 2, 4, 6, 8]) else 1.5
    yoni = 4.0 if b_nak == g_nak else 2.0
    maitri = 5.0 if SIGN_LORDS[b_sign] == SIGN_LORDS[g_sign] else 3.0
    gana = 6.0 if GANA_NAK[b_nak] == GANA_NAK[g_nak] else (5.0 if abs(GANA_NAK[b_nak] - GANA_NAK[g_nak]) == 1 else 1.0)

    sign_dist = ((g_sign - b_sign) % 12) + 1
    rev_dist = ((b_sign - g_sign) % 12) + 1
    bhakoot = 0.0 if (sign_dist in [2, 6, 8, 12] or rev_dist in [2, 6, 8, 12]) else 7.0
    nadi = 0.0 if NADI_NAK[b_nak] == NADI_NAK[g_nak] else 8.0

    total = round(varna + vashya + tara + yoni + maitri + gana + bhakoot + nadi, 1)

    return {
        "status": "success",
        "totalScore": total,
        "maxScore": 36,
        "verdict": "Excellent Match" if total >= 25 else ("Good Match" if total >= 18 else "Needs Consultation"),
        "ashtakoota": [
            {"koot": "Varna", "max": 1, "obtained": varna, "area": "Work & Spiritual Compatibility"},
            {"koot": "Vashya", "max": 2, "obtained": vashya, "area": "Mutual Attraction & Control"},
            {"koot": "Tara", "max": 3, "obtained": tara, "area": "Destiny & Health"},
            {"koot": "Yoni", "max": 4, "obtained": yoni, "area": "Intimacy & Nature"},
            {"koot": "Graha Maitri", "max": 5, "obtained": maitri, "area": "Mental & Friendship Compatibility"},
            {"koot": "Gana", "max": 6, "obtained": gana, "area": "Temperament & Behavior"},
            {"koot": "Bhakoot", "max": 7, "obtained": bhakoot, "area": "Love, Family & Wealth"},
            {"koot": "Nadi", "max": 8, "obtained": nadi, "area": "Progeny & Genetic Compatibility"}
        ],
        "manglikComparison": {
            "boyManglik": b_kundli["dosha"]["manglik"]["isPresent"],
            "girlManglik": g_kundli["dosha"]["manglik"]["isPresent"],
            "compatible": b_kundli["dosha"]["manglik"]["isPresent"] == g_kundli["dosha"]["manglik"]["isPresent"]
        }
    }

# --- 2. DAILY PANCHANG (REAL SUNRISE / SUNSET / RAHU KAAL / ABHIJIT) ---
TITHIS = [
    "Shukla Pratipada", "Shukla Dwitiya", "Shukla Tritiya", "Shukla Chaturthi", "Shukla Panchami",
    "Shukla Shashthi", "Shukla Saptami", "Shukla Ashtami", "Shukla Navami", "Shukla Dashami",
    "Shukla Ekadashi", "Shukla Dwadashi", "Shukla Trayodashi", "Shukla Chaturdashi", "Purnima",
    "Krishna Pratipada", "Krishna Dwitiya", "Krishna Tritiya", "Krishna Chaturthi", "Krishna Panchami",
    "Krishna Shashthi", "Krishna Saptami", "Krishna Ashtami", "Krishna Navami", "Krishna Dashami",
    "Krishna Ekadashi", "Krishna Dwadashi", "Krishna Trayodashi", "Krishna Chaturdashi", "Amavasya"
]
YOGAS = [
    "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shula",
    "Ganda", "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan",
    "Parigha", "Shiva", "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti"
]
# 1-based daytime segment (1..8) for Rahu Kaal by weekday (Mon=0 .. Sun=6)
RAHU_SEGMENT = {
    0: 2, # Monday: 2nd segment
    1: 7, # Tuesday: 7th segment
    2: 5, # Wednesday: 5th segment
    3: 6, # Thursday: 6th segment
    4: 4, # Friday: 4th segment
    5: 3, # Saturday: 3rd segment
    6: 8, # Sunday: 8th segment
}

class PanchangInput(BaseModel):
    date: str         # YYYY-MM-DD
    place: str
    latitude: float
    longitude: float
    timezone: str = "Asia/Kolkata"

def _fmt_min_to_ampm(minutes_from_midnight: int) -> str:
    mins = minutes_from_midnight % (24 * 60)
    h24 = mins // 60
    m = mins % 60
    ampm = "AM" if h24 < 12 else "PM"
    h12 = h24 % 12
    if h12 == 0:
        h12 = 12
    return f"{h12:02d}:{m:02d} {ampm}"

RAHU_SLOT_BY_WEEKDAY = {
    0: 2,  # Monday
    1: 7,  # Tuesday
    2: 5,  # Wednesday
    3: 6,  # Thursday
    4: 4,  # Friday
    5: 3,  # Saturday
    6: 8,  # Sunday
}

def _fmt_mins_ampm(total_mins: int) -> str:
    mins = total_mins % (24 * 60)
    h24 = mins // 60
    m = mins % 60
    ampm = "AM" if h24 < 12 else "PM"
    h12 = h24 % 12
    if h12 == 0:
        h12 = 12
    return f"{h12:02d}:{m:02d} {ampm}"

def calc_sunrise_sunset(date_str: str, lat: float, lon: float, tz_name: str):
    local_tz = pytz.timezone(tz_name)
    dt_midnight_local = local_tz.localize(datetime.strptime(f"{date_str} 00:00:00", "%Y-%m-%d %H:%M:%S"))
    dt_midnight_utc = dt_midnight_local.astimezone(pytz.UTC)
    jd_start = swe.julday(
        dt_midnight_utc.year,
        dt_midnight_utc.month,
        dt_midnight_utc.day,
        dt_midnight_utc.hour + dt_midnight_utc.minute / 60.0 + dt_midnight_utc.second / 3600.0,
    )

    geopos = (lon, lat, 0.0)
    flags = swe.FLG_SWIEPH

    rise_res = swe.rise_trans(jd_start, swe.SUN, swe.CALC_RISE | swe.BIT_DISC_CENTER, geopos, 0.0, 1013.25, flags)
    set_res = swe.rise_trans(rise_res[1][0], swe.SUN, swe.CALC_SET | swe.BIT_DISC_CENTER, geopos, 0.0, 1013.25, flags)

    sunrise_dt = jd_to_local_dt(rise_res[1][0], tz_name)
    sunset_dt = jd_to_local_dt(set_res[1][0], tz_name)

    rise_mins = sunrise_dt.hour * 60 + sunrise_dt.minute + (1 if sunrise_dt.second >= 30 else 0)
    set_mins = sunset_dt.hour * 60 + sunset_dt.minute + (1 if sunset_dt.second >= 30 else 0)
    if set_mins <= rise_mins:
        set_mins += 24 * 60

    day_span = set_mins - rise_mins
    eighth = day_span / 8.0
    weekday_idx = datetime.strptime(date_str, "%Y-%m-%d").weekday()
    rk_idx = RAHU_SEGMENT[weekday_idx] - 1

    rk_start = int(round(rise_mins + eighth * rk_idx))
    rk_end = int(round(rise_mins + eighth * (rk_idx + 1)))

    mid_mins = rise_mins + (day_span / 2.0)
    abh_start = int(round(mid_mins - 24))
    abh_end = int(round(mid_mins + 24))

    return (
        _fmt_mins_ampm(rise_mins),
        _fmt_mins_ampm(set_mins),
        f"{_fmt_mins_ampm(rk_start)} - {_fmt_mins_ampm(rk_end)}",
        f"{_fmt_mins_ampm(abh_start)} - {_fmt_mins_ampm(abh_end)}",
        rise_res[1][0],
    )

@app.post("/api/panchang")
def get_panchang(data: PanchangInput):
    sunrise_str, sunset_str, rahu_str, abhijit_str, sunrise_jd = calc_sunrise_sunset(
        data.date, data.latitude, data.longitude, data.timezone
    )
    flags = swe.FLG_SWIEPH | swe.FLG_SIDEREAL
    sun_lon = swe.calc_ut(sunrise_jd, swe.SUN, flags)[0][0] % 360.0
    moon_lon = swe.calc_ut(sunrise_jd, swe.MOON, flags)[0][0] % 360.0

    diff = (moon_lon - sun_lon) % 360.0
    tithi_idx = int(diff // 12.0) % len(TITHIS)
    nak_name, nak_pada = get_nakshatra(moon_lon)
    yoga_idx = int(((sun_lon + moon_lon) % 360.0) // (360.0 / 27.0)) % len(YOGAS)
    weekday = datetime.strptime(data.date, "%Y-%m-%d").strftime("%A")

    return {
        "status": "success",
        "date": data.date,
        "place": data.place,
        "vara": weekday,
        "tithi": TITHIS[tithi_idx],
        "paksha": "Shukla Paksha" if tithi_idx < 15 else "Krishna Paksha",
        "nakshatra": f"{nak_name} (Pada {nak_pada})",
        "yoga": YOGAS[yoga_idx],
        "sunrise": sunrise_str,
        "sunset": sunset_str,
        "rahuKaal": rahu_str,
        "abhijitMuhurat": abhijit_str,
    }

@app.post("/api/dasha")
def get_dasha(data: BirthInput):
    moon_lon, _, nak_idx = get_moon_info(data)
    nak_len = 360.0 / 27.0
    rem_fraction = 1.0 - ((moon_lon % nak_len) / nak_len)

    start_lord_idx = nak_idx % 9
    dt_birth = datetime.strptime(data.dob, "%Y-%m-%d")
    start_decimal_year = dt_birth.year + ((dt_birth.timetuple().tm_yday - 1) / 365.25)
    current_year = start_decimal_year
    timeline = []

    for i in range(9):
        lord, years = DASHA_ORDER[(start_lord_idx + i) % 9]
        duration = round(years * rem_fraction, 2) if i == 0 else float(years)
        end_year = round(current_year + duration, 2)
        timeline.append({
            "planet": lord,
            "durationYears": duration,
            "startYear": round(current_year, 2),
            "endYear": end_year
        })
        current_year = end_year

    return {"status": "success", "mahadasha": timeline}
