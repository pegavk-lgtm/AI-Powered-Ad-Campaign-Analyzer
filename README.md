# AdScope | Ad Campaign Analyzer

Compare ad costs, clicks and conversions in a local browser dashboard. AdScope was built with AI coding assistance. Its calculations and recommendations use readable JavaScript rules. No API key, AI service, account or database is needed.

## Install and run

1. On [GitHub](https://github.com/pegavk-lgtm/AI-Powered-Ad-Campaign-Analyzer), select **Code → Download ZIP**. If you already have the project folder, skip this step.
2. Extract the ZIP. On Windows, right-click it and select **Extract All**.
3. Open the extracted folder and double-click **index.html**. Use a current version of Edge, Chrome, Firefox or Safari with JavaScript enabled. Leave the project files together.
4. The dashboard opens with six fictional campaigns. Click **Upload CSV** and choose a file, or drop one into the dialog. Try [sample.csv](sample.csv) first.
5. Select **Restore sample data** at the bottom of the page or reload the page to discard an upload.

The app works offline. It reads a file in browser memory and never sends it to a server. Keep private campaign exports out of public repositories.

## Explore the dashboard

- **Overview** shows totals, campaign spend shares and two selectable metrics. The first metric uses the left axis and the second uses the right. Hover, tap or use the arrow keys on the chart to inspect values. Selecting a campaign in the spend legend filters the report.
- **Platforms** compares channels using a bar chart and a table. Choose a metric in the chart menu.
- **Campaigns** includes a sortable table. Click a column header to change the sort order. Search narrows the table and its **Export CSV** download. The dashboard totals still reflect the global filters.
- **Trends** shows daily or weekly totals and a daily breakdown. Weeks start on Monday. The app plots reported dates only. Missing days do not count as zeros. A single date or an undated file uses bars on Overview.
- **Insights** explains the strongest and weakest campaigns and suggests tests. Compare campaigns with similar goals and conversion values.

Use **Filters** for platform, audience and goal. Campaign and date filters also carry across views. If the selection matches no rows, choose **Reset filters**.

## Prepare a CSV

Save a comma-separated UTF-8 file up to 5 MB. Include a header row. Column order and capitalization do not matter. The smallest useful example is

```csv
Campaign,Spend,Impressions,Clicks,Conversions
Search,120.50,10000,400,20
Social,95,8000,260,5
```

| Column | Input |
| --- | --- |
| Campaign | Required name. Identical names are combined across rows and platforms. |
| Spend | Required nonnegative USD amount with at most two decimal places. |
| Impressions, Clicks, Conversions | Required nonnegative whole numbers. Use 0 for a known zero. |
| Date | Optional date such as 2026-06-01. Supply a valid date on every row if included. |
| Platform, Audience, Goal | Optional categories. Channel, Target Audience and Campaign Goal also work. |
| Revenue | Optional nonnegative USD amount on every row. Enables revenue and ROI. |

Wrap values containing commas in double quotes. Fix the indicated record if an error appears. A failed upload leaves the previous report in place. Dollar signs are accepted. Convert currencies to USD before importing.

## How the analysis works

The app adds spend in cents and sums the counts before calculating rates. It displays a dash for a zero denominator and exports a blank in that case.

| Metric | Formula |
| --- | --- |
| Click-through rate (CTR) | 100 × clicks ÷ impressions |
| Cost per click (CPC) | spend ÷ clicks |
| Cost per conversion | spend ÷ conversions |
| Advertising ROI | 100 × (revenue − spend) ÷ spend |

Advertising ROI only subtracts ad spend. Other operating costs can change profitability. Rankings use **cost per conversion**. The lowest cost wins. The highest cost ranks last unless a campaign spent money without converting, which receives the lowest rank. Campaigns without spend or conversions are excluded. Equal scores share a rank. A single eligible campaign or an all-way tie gets no forced winner. If none converted, the report flags wasted spend for investigation.

## Verify the example

The included CSV has 180 records across 30 days. Expect **$12,840** spend, **830,000** impressions, **21,170** clicks and **840** conversions. CTR is **2.55%**, CPC is **$0.61**, and cost per conversion is **$15.29**. Retargeting leads at **$10.00** and Display Ads trails at **$50.00**. The sample has $26,296 in revenue and 104.80% advertising ROI.

If you have Node.js 18 or later, run `node --test test.js` from the extracted folder for the optional automated tests. Node is unnecessary to use the dashboard.

## Project files

| File | Purpose |
| --- | --- |
| index.html and styles.css | Page content and responsive layout |
| analysis.js | CSV parsing, validation, calculations and ranking |
| app.js | Charts, filters, table, recommendations and downloads |
| sample.csv and sample.js | The same fictional dataset in downloadable and embedded form so local files work offline |
| test.js | Calculation and validation tests |
| [Prompts.md](Prompts.md) | Week 1 development notes and demonstration outline |

![AdScope dashboard with fictional June campaign data](dashboard.png)
