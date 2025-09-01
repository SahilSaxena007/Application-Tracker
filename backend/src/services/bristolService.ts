import axios from "axios";
import * as cheerio from "cheerio";

const TRACKR_URL = "https://app.the-trackr.com/uk-technology/graduate-programmes";

export async function fetchTrackrData() {
  const res = await axios.get(TRACKR_URL, {
    headers: { "User-Agent": "Mozilla/5.0" }
  });

  const $ = cheerio.load(res.data);
  const results: any[] = [];

  $("tr").each((_, el) => {
    const company = $(el).find("td:nth-child(2) a").text().trim();
    const companyLink = $(el).find("td:nth-child(2) a").attr("href") || null;
    const programme = $(el).find("td:nth-child(3) a").text().trim();
    const programmeLink = $(el).find("td:nth-child(3) a").attr("href") || null;
    const openingDate = $(el).find("td:nth-child(4)").text().trim();
    const closingDate = $(el).find("td:nth-child(5)").text().trim();

    if (company && programme) {
      results.push({
        company,
        companyLink: companyLink ? `https://app.the-trackr.com${companyLink}` : null,
        role: programme,
        link: programmeLink,
        openingDate,
        closingDate
      });
    }
  });

  return results;
}

export async function autocompleteCompany(query: string) {
  const data = await fetchTrackrData();
  return data.filter((d) =>
    d.company.toLowerCase().includes(query.toLowerCase())
  );
}
