import { Router } from "express";
import {
  searchLocations,
  generateKundli,
  matchKundli,
  getPanchang,
  getDasha,
} from "../controllers/astroController";
import { createMemoryCache } from "../middlewares/cacheMiddleware";

const router = Router();
const astroCache = createMemoryCache(5 * 60 * 1000);

router.get("/locations", searchLocations);
router.post("/kundli", astroCache, generateKundli);
router.post("/matching", astroCache, matchKundli);
router.post("/panchang", astroCache, getPanchang);
router.post("/dasha", astroCache, getDasha);

export default router;
