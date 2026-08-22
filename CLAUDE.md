# OtoHeal Scraper · Coding Agent Rules & Pinned Collector IDs
# Bright Data Scraper Studio Hackathon Entry

## Pinned Production Collector IDs:
1. **c_gov_8f2a91**: GovProcure Pulse (Municipal RFPs & Bids)
   - Target: https://procure.austintexas.gov/solicitations/active
   - Trigger: `POST https://api.brightdata.com/dca/trigger?collector=c_gov_8f2a91`
   - Cron: `0 */4 * * *`
2. **c_agri_4e7b12**: AgriPrice Terminal (Regional Spot Grain)
   - Target: https://exchange.midwestgrain.org/spot-ticker
   - Trigger: `POST https://api.brightdata.com/dca/trigger?collector=c_agri_4e7b12`
   - Cron: `*/30 * * * *`
3. **c_bioreg_91d3c5**: BioReg Sentinel (FDA Fast-Track & Orphan Drugs)
   - Target: https://regulatory.biopharmbulletin.org/approvals
   - Trigger: `POST https://api.brightdata.com/dca/trigger?collector=c_bioreg_91d3c5`
   - Cron: `0 0 * * *`
4. **c_devapi_33b8a0**: DevChangelog Matrix (AI SDK Changelogs)
   - Target: https://docs.anthropic-ecosystem.io/changelog
   - Trigger: `POST https://api.brightdata.com/dca/trigger?collector=c_devapi_33b8a0`
   - Cron: `0 12 * * *`

## Terminal CLI Workflow:
- Login: `npx -p @brightdata/cli bdata login`
- Run Collector: `npx -p @brightdata/cli bdata scraper run <collector_id> <target_url> --pretty`
- Self-Heal: `npx -p @brightdata/cli bdata scraper heal <collector_id> "<description of what broke>"`
- Create: `npx -p @brightdata/cli bdata scraper create <url> "<data to extract>"`
