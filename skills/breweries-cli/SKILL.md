---
name: breweries-cli
description: "Search and explore breweries from the Open Brewery DB - breweries (list, get, search, random, meta). Use when user mentions 'openbrewery', 'brewery', 'breweries', or wants to look up beer/brewing information."
---

# breweries-cli

CLI for the [Open Brewery DB](https://www.openbrewerydb.org/) — a free, public API with data on breweries worldwide. No authentication required.

## Setup

Run once per session to make the CLI available:
```bash
export PATH="$HOME/.local/bin:$PATH"
```

If `breweries-cli` is not found, install and build it:
```bash
bun --version || curl -fsSL https://bun.sh/install | bash
npx api2cli bundle breweries
npx api2cli link breweries
export PATH="$HOME/.local/bin:$PATH"
```

Always use `--json` flag when calling commands programmatically.

## Resources

### breweries

```
breweries-cli breweries list [filters]       # List breweries (filterable)
breweries-cli breweries get <id>             # Get a brewery by OBDB ID
breweries-cli breweries search <query>       # Search by name
breweries-cli breweries random [--size n]    # Get random brewery/breweries
breweries-cli breweries meta [filters]       # Get total count + metadata
```

**List filters:** `--by-city`, `--by-country`, `--by-name`, `--by-state`, `--by-postal`, `--by-type`, `--by-ids`, `--by-dist <lat,lon>`, `--per-page`, `--page`, `--sort`

**Types:** micro, nano, regional, brewpub, large, planning, bar, contract, proprietor, closed

**Examples:**
```bash
breweries-cli breweries list --by-city Portland --json
breweries-cli breweries list --by-state Oregon --by-type micro
breweries-cli breweries search "stone brewing" --json
breweries-cli breweries get madtree-brewing-cincinnati --json
breweries-cli breweries random --size 5 --json
breweries-cli breweries meta --by-type micro --json
```

## Global Flags

All commands support: `--json`, `--format <text|json|csv|yaml>`, `--verbose`, `--no-color`, `--no-header`
