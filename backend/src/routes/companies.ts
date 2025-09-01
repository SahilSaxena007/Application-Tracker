import { Router } from "express";
import prisma from "../utils/db";
import { autocompleteCompany, fetchTrackrData } from "../services/bristolService";

const router = Router();

// Get all companies
router.get("/", async (_, res) => {
  const companies = await prisma.company.findMany();
  res.json(companies);
});

// Add new company
router.post("/", async (req, res) => {
  try {
    const { tier, ...rest } = req.body;

    const company = await prisma.company.create({
      data: {
        ...rest,
        tier: Number(tier),   // 👈 force conversion
      },
    });

    res.json(company);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
});


// Autocomplete (scrapes Trackr)
router.get("/autocomplete", async (req, res) => {
  const query = req.query.query as string;
  if (!query) return res.json([]);
  const results = await autocompleteCompany(query);
  res.json(results);
});

// Quick scrape test
router.get("/scrape-test", async (_, res) => {
  const results = await fetchTrackrData();
  res.json(results.slice(0, 5));
});

export default router;
