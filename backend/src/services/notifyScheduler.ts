import cron from "node-cron";
import prisma from "../utils/db";
import { fetchTrackrData } from "./bristolService";
import { sendEmail, sendTelegram } from "./notifyService";

// Runs every 12 hours
cron.schedule("0 */12 * * *", async () => {
  console.log("⏰ Running Trackr check...");

  try {
    const companies = await prisma.company.findMany();
    const trackr = await fetchTrackrData();

    for (const c of companies) {
      const match = trackr.find((t) =>
        t.company.toLowerCase() === c.name.toLowerCase()
      );

      if (match?.openingDate) {
        const openDate = new Date(match.openingDate);
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (openDate.toDateString() === tomorrow.toDateString() && !c.link) {
          await prisma.company.update({
            where: { id: c.id },
            data: { link: match.link },
          });

          const msg = `🚨 ${c.name} (${c.role}) opens tomorrow!\n${match.link}`;
          await sendEmail("placeholder@example.com", "New Application Opening", msg);
          await sendTelegram(msg);
        }
      }
    }
  } catch (err) {
    console.error("Error in notifyScheduler:", err);
  }
});
