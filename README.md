# @n8n-dev/n8n-nodes-fec-gov

![fec-gov Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-fec-gov.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-fec-gov)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing fec-gov API integrations by hand.**

Every time you connect n8n to fec-gov, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to fec-gov took 5 minutes, not half a day?**

This node gives you **19+ resources** out of the box: **Candidate**, **Committee**, **Dates**, **Financial**, **Search**, and 14 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-fec-gov
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-fec-gov`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **fec-gov API** → paste your API key
3. Drag the **fec-gov** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Candidate</b> (11 operations)</summary>

- Get Candidate
- Get Candidate History
- Get Candidate Totals
- Get Candidates
- Get Candidates Search
- Get Candidates Totals
- Get Candidates Totals Aggregates
- Get Candidates Totals By Office
- Get Candidates Totals By Office By Party
- Get Committee Candidates
- Get Committee Candidates History

</details>

<details>
<summary><b>Committee</b> (5 operations)</summary>

- Get Candidate Committees
- Get Candidate Committees History
- Get Committee
- Get Committee History
- Get Committees

</details>

<details>
<summary><b>Dates</b> (4 operations)</summary>

- Get Calendar Dates
- Get Calendar Dates Export
- Get Election Dates
- Get Reporting Dates

</details>

<details>
<summary><b>Financial</b> (8 operations)</summary>

- Get Committee Reports
- Get Committee Totals
- Get Elections
- Get Elections Search
- Get Elections Summary
- Get Reports
- Get Totals By Entity
- Get Totals

</details>

<details>
<summary><b>Search</b> (2 operations)</summary>

- Get Names Candidates
- Get Names Committees

</details>

<details>
<summary><b>Filings</b> (4 operations)</summary>

- Get Candidate Filings
- Get Committee Filings
- Get Filings
- Get Operations Log

</details>

<details>
<summary><b>Receipts</b> (11 operations)</summary>

- Get Schedules Schedule A
- Get Schedules Schedule A By Employer
- Get Schedules Schedule A By Occupation
- Get Schedules Schedule A By Size
- Get Schedules Schedule A By Size By Candidate
- Get Schedules Schedule A By State
- Get Schedules Schedule A By State By Candidate
- Get Schedules Schedule A By State By Candidate Totals
- Get Schedules Schedule A By State Totals
- Get Schedules Schedule A By Zip
- Get Schedules Schedule A Efile

</details>

<details>
<summary><b>Disbursements</b> (5 operations)</summary>

- Get Schedules Schedule B
- Get Schedules Schedule B By Purpose
- Get Schedules Schedule B By Recipient
- Get Schedules Schedule B By Recipient ID
- Get Schedules Schedule B Efile

</details>

<details>
<summary><b>Loans</b> (1 operations)</summary>

- Get Schedules Schedule C

</details>

<details>
<summary><b>Debts</b> (1 operations)</summary>

- Get Schedules Schedule D

</details>

<details>
<summary><b>Independent Expenditures</b> (4 operations)</summary>

- Get Schedules Schedule E
- Get Schedules Schedule E By Candidate
- Get Schedules Schedule E Efile
- Get Schedules Schedule E Totals By Candidate

</details>

<details>
<summary><b>Party Coordinated Expenditures</b> (1 operations)</summary>

- Get Schedules Schedule F

</details>

<details>
<summary><b>Communication Cost</b> (4 operations)</summary>

- Get Communication Costs
- Get Communication Costs Aggregates
- Get Communication Costs By Candidate
- Get Communication Costs Totals By Candidate

</details>

<details>
<summary><b>Electioneering</b> (4 operations)</summary>

- Get Electioneering
- Get Electioneering Aggregates
- Get Electioneering By Candidate
- Get Electioneering Totals By Candidate

</details>

<details>
<summary><b>Presidential</b> (5 operations)</summary>

- Get Presidential Contributions By Candidate
- Get Presidential Contributions By Size
- Get Presidential Contributions By State
- Get Presidential Coverage End Date
- Get Presidential Financial Summary

</details>

<details>
<summary><b>Filer Resources</b> (2 operations)</summary>

- Get Rad Analyst
- Get State Election Office

</details>

<details>
<summary><b>Efiling</b> (4 operations)</summary>

- Get Efile Filings
- Get Efile Reports House Senate
- Get Efile Reports Pac Party
- Get Efile Reports Presidential

</details>

<details>
<summary><b>Audit</b> (5 operations)</summary>

- Get Audit Case
- Get Audit Category
- Get Audit Primary Category
- Get Names Audit Candidates
- Get Names Audit Committees

</details>

<details>
<summary><b>Legal</b> (1 operations)</summary>

- Get Legal Search

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from fec-gov docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official fec-gov OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **fec-gov** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the fec-gov API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
