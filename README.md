# AdScope | Ad Campaign Analyzer

AdScope compares advertising costs and conversions across campaigns and platforms. It runs offline in your browser. Uploaded data stays on your device.

## Run the dashboard

1. Select **Code → Download ZIP** and extract the folder.
2. Double-click **index.html**. Keep the JavaScript and CSS files in the same folder.
3. Explore the sample dashboard or select **Upload CSV** to analyze your own data.

No installation, server, or API key is required. Reload the page to restore the sample data.

![AdScope dashboard showing six sample campaigns](dashboard.png)

## CSV format

Use a UTF-8, comma-separated file up to 5 MB. These five columns are required, in any order.

```csv
Campaign,Spend,Impressions,Clicks,Conversions
Search,120.50,10000,400,20
Social,95,8000,260,5
```

Enter spend in USD with up to two decimal places. Counts must be nonnegative whole numbers. Rows with the same campaign name are combined.

| Optional column | What it enables |
| --- | --- |
| Date | Date filters and daily or weekly charts. Use YYYY-MM-DD. |
| Platform | Channel comparisons and filtering |
| Audience, Goal | Additional filters |
| Revenue | Advertising ROI. Use USD. |

The included [sample.csv](sample.csv) contains all optional columns.

## Dashboard notes

- **Overview** shows spend, impressions, clicks, conversions, and spending shares. The first chart metric uses the left axis and the second uses the right.
- **Platforms** compares channels. **Trends** shows reported dates, with weekly totals starting on Monday.
- **Campaigns** lets you sort and search the table. **Export CSV** downloads the matching rows. Search affects only the table and export. Global filters apply across all views.
- **Insights** ranks campaigns by cost per conversion and suggests improvements. Compare campaigns with similar goals and conversion values.

## Calculations

Rates use the totals for the selected rows. A dash indicates a zero denominator.

| Metric | Formula |
| --- | --- |
| Click-through rate | 100 × clicks ÷ impressions |
| Cost per click | spend ÷ clicks |
| Cost per conversion | spend ÷ conversions |
| Advertising ROI | 100 × (revenue − spend) ÷ spend |

The lowest cost per conversion ranks first. Campaigns that spend money without converting rank last. Campaigns with neither spend nor conversions are excluded. Ties share a rank. Advertising ROI excludes operating costs other than ad spend.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Dashboard entry point |
| `styles.css` | Responsive layout |
| `analysis.js` | CSV validation, totals, and rankings |
| `app.js` | Charts, filters, recommendations, and exports |
| `sample.csv`, `sample.js` | Downloadable and embedded copies of the same fictional data |
| `dashboard.png` | Dashboard preview |
| `test.js` | Automated tests |

## Tests

The sample totals are $12,840 in spend, 830,000 impressions, 21,170 clicks, and 840 conversions. With Node.js 18 or later, run `node --test test.js` in the project folder to check the calculations and CSV validation.
