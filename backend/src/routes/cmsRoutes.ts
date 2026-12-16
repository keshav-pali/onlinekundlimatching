import { Router } from "express";
import { listSeoPages, getSeoPageBySlug, upsertSeoPage } from "../controllers/cmsController";

const router = Router();
router.get("/cms/seo", listSeoPages);
router.get("/cms/seo/{*slug}", getSeoPageBySlug);
router.post("/cms/seo", upsertSeoPage);

export default router;
