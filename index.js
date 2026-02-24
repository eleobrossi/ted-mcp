import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const TED_URL = "https://api.ted.europa.eu/v3/notices/search";

app.get("/", (req, res) => {
  res.send("TED MCP Server running");
});

app.post("/search_ted_notices", async (req, res) => {
  try {
    const { query, limit = 10 } = req.body;

    const payload = {
      query,
      fields: [
        "publication-number",
        "notice-title",
        "buyer-name",
        "buyer-country",
        "deadline-date-lot",
        "classification-cpv",
        "links"
      ],
      page: 1,
      limit,
      scope: "ALL",
      checkQuerySyntax: false,
      paginationMode: "PAGE_NUMBER",
      onlyLatestVersions: true
    };

    const response = await fetch(TED_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    res.json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));