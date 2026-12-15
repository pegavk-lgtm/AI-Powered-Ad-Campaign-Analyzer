# Week 1 development notes

## Problem and audience

A marketer needs to decide which campaigns to investigate before changing bids. Comparing conversion counts alone obscures the cost of producing those conversions. This project puts spend, response rates, conversion costs and revenue together in a browser report.

## Initial prompt

> Build a simple Ad Campaign Analyzer application that allows users to upload a CSV file containing advertising campaign data.
>
> The application should calculate total advertising spend, impressions, clicks, conversions, click-through rate, cost per click and cost per conversion.
>
> Display the results in an interactive dashboard with charts and tables. Identify the best-performing and worst-performing campaigns and provide recommendations for improving performance.
>
> Include sample data, installation instructions and a README file explaining how to run the application. Keep the implementation simple and beginner-friendly.

## Iterations and observations

1. Codex separated the CSV parser and arithmetic from the page. That made it possible to test ratios and rankings without a browser.
2. A second sample included platform and revenue but lacked dates. The overview now compares campaigns with grouped bars when a trend would be misleading. The original file stays local.
3. The December course brief called for platform comparisons and filters for channel, audience and goal. The sample gained those columns and revenue. Each view now recalculates from the selected rows.
4. Browser tests covered importing, switching views, filtering to zero matches, restoring the sample, sorting and exporting. An early test failed because a local test page resolved navigation relative to a different directory. Using the test page's own URL fixed the test.
5. A zero conversion count makes cost per conversion undefined. Reporting $0 would wrongly suggest excellent performance. The dashboard shows a dash and separately flags campaigns with spend and no conversions.

## Demonstration outline

1. Open index.html and explain how Codex helped separate the calculations from the charts.
2. Choose Upload CSV and load sample.csv. Show the four totals and the spend and conversions trend.
3. Filter to Facebook. Confirm $6,000 spend and 504 conversions in Platforms and Trends.
4. Clear the filters. In Campaigns, sort by cost per conversion and search for Retargeting. Export the matching row.
5. Open Insights and compare Retargeting with Display Ads. Discuss testing creative versus increasing spend and why conversion quality matters.

## Possible next iteration

Allow different currencies and separate targets by goal. Add comparison periods once the input covers multiple months.
