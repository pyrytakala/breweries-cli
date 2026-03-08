import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const breweriesResource = new Command("breweries").description(
  "Search and explore breweries from Open Brewery DB"
);

// LIST
breweriesResource
  .command("list")
  .description("List breweries with optional filters")
  .option("--by-city <city>", "Filter by city")
  .option("--by-country <country>", "Filter by country")
  .option("--by-name <name>", "Filter by name")
  .option("--by-state <state>", "Filter by full state name (no abbreviations)")
  .option("--by-postal <postal>", "Filter by postal/ZIP code")
  .option("--by-type <type>", "Filter by type: micro, nano, regional, brewpub, large, planning, bar, contract, proprietor, closed")
  .option("--by-ids <ids>", "Comma-separated list of brewery IDs")
  .option("--by-dist <lat,lon>", "Sort by distance from lat,lon coordinates")
  .option("--per-page <n>", "Results per page (max 200)", "50")
  .option("--page <n>", "Page number", "1")
  .option("--sort <field>", "Sort by field asc/desc (e.g. name:asc)")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    `
Examples:
  openbrewery-cli breweries list
  openbrewery-cli breweries list --by-city Portland
  openbrewery-cli breweries list --by-state Oregon --by-type micro
  openbrewery-cli breweries list --by-country USA --per-page 100 --json
  openbrewery-cli breweries list --sort name:asc`
  )
  .action(async (opts) => {
    try {
      const params: Record<string, string> = {};
      if (opts.byCity) params.by_city = opts.byCity;
      if (opts.byCountry) params.by_country = opts.byCountry;
      if (opts.byName) params.by_name = opts.byName;
      if (opts.byState) params.by_state = opts.byState;
      if (opts.byPostal) params.by_postal = opts.byPostal;
      if (opts.byType) params.by_type = opts.byType;
      if (opts.byIds) params.by_ids = opts.byIds;
      if (opts.byDist) params.by_dist = opts.byDist;
      if (opts.perPage) params.per_page = opts.perPage;
      if (opts.page) params.page = opts.page;
      if (opts.sort) params.sort = opts.sort;
      const data = await client.get("/breweries", params);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// GET
breweriesResource
  .command("get <id>")
  .description("Get a single brewery by its OBDB ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    `
Examples:
  openbrewery-cli breweries get madtree-brewing-cincinnati
  openbrewery-cli breweries get madtree-brewing-cincinnati --json`
  )
  .action(async (id, opts) => {
    try {
      const data = await client.get(`/breweries/${id}`);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// SEARCH
breweriesResource
  .command("search <query>")
  .description("Search breweries by name (partial, case-insensitive)")
  .option("--per-page <n>", "Results per page (max 200)", "50")
  .option("--page <n>", "Page number", "1")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    `
Examples:
  openbrewery-cli breweries search "dog"
  openbrewery-cli breweries search "samuel adams" --json
  openbrewery-cli breweries search "stone" --per-page 10`
  )
  .action(async (query, opts) => {
    try {
      const params: Record<string, string> = { query };
      if (opts.perPage) params.per_page = opts.perPage;
      if (opts.page) params.page = opts.page;
      const data = await client.get("/breweries/search", params);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// RANDOM
breweriesResource
  .command("random")
  .description("Get one or more random breweries")
  .option("--size <n>", "Number of random breweries to return (max 50)", "1")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    `
Examples:
  openbrewery-cli breweries random
  openbrewery-cli breweries random --size 5
  openbrewery-cli breweries random --size 3 --json`
  )
  .action(async (opts) => {
    try {
      const params: Record<string, string> = {};
      if (opts.size) params.size = opts.size;
      const data = await client.get("/breweries/random", params);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// META
breweriesResource
  .command("meta")
  .description("Get metadata (total count) with optional filters")
  .option("--by-city <city>", "Filter by city")
  .option("--by-country <country>", "Filter by country")
  .option("--by-name <name>", "Filter by name")
  .option("--by-state <state>", "Filter by full state name")
  .option("--by-postal <postal>", "Filter by postal/ZIP code")
  .option("--by-type <type>", "Filter by brewery type")
  .option("--by-ids <ids>", "Comma-separated list of brewery IDs")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    `
Examples:
  openbrewery-cli breweries meta
  openbrewery-cli breweries meta --by-country South Korea
  openbrewery-cli breweries meta --by-type micro --json`
  )
  .action(async (opts) => {
    try {
      const params: Record<string, string> = {};
      if (opts.byCity) params.by_city = opts.byCity;
      if (opts.byCountry) params.by_country = opts.byCountry;
      if (opts.byName) params.by_name = opts.byName;
      if (opts.byState) params.by_state = opts.byState;
      if (opts.byPostal) params.by_postal = opts.byPostal;
      if (opts.byType) params.by_type = opts.byType;
      if (opts.byIds) params.by_ids = opts.byIds;
      const data = await client.get("/breweries/meta", params);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
