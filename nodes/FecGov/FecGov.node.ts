import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { candidateDescription } from './resources/candidate';
import { committeeDescription } from './resources/committee';
import { datesDescription } from './resources/dates';
import { financialDescription } from './resources/financial';
import { searchDescription } from './resources/search';
import { filingsDescription } from './resources/filings';
import { receiptsDescription } from './resources/receipts';
import { disbursementsDescription } from './resources/disbursements';
import { loansDescription } from './resources/loans';
import { debtsDescription } from './resources/debts';
import { independentExpendituresDescription } from './resources/independent-expenditures';
import { partyCoordinatedExpendituresDescription } from './resources/party-coordinated-expenditures';
import { communicationCostDescription } from './resources/communication-cost';
import { electioneeringDescription } from './resources/electioneering';
import { presidentialDescription } from './resources/presidential';
import { filerResourcesDescription } from './resources/filer-resources';
import { efilingDescription } from './resources/efiling';
import { auditDescription } from './resources/audit';
import { legalDescription } from './resources/legal';

export class FecGov implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Fec Gov',
                name: 'N8nDevFecGov',
                icon: { light: 'file:./fec-gov.png', dark: 'file:./fec-gov.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API explores candidate and committee campaign funding methods.',
                defaults: { name: 'Fec Gov' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevFecGovApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Candidate",
					"value": "Candidate",
					"description": "Candidate endpoints give you access to information about the people running for office. This information is organized by `candidate_id`. If you're unfamiliar with candidate IDs, using `/candidates/search/` will help you locate a particular candidate. \n\n Officially, a candidate is an individual seeking nomination for election to a federal office. People become candidates when they (or agents working on their behalf) raise contributions or make expenditures that exceed $5,000. \n\n The candidate endpoints primarily use data from FEC registration [Form 1](https://www.fec.gov/resources/cms-content/documents/fecfrm1.pdf) for committee information and [Form 2](https://www.fec.gov/resources/cms-content/documents/fecfrm2.pdf) for candidate information."
				},
				{
					"name": "Committee",
					"value": "Committee",
					"description": "Committees are entities that spend and raise money in an election. Their characteristics and relationships with candidates can change over time. \n\n You might want to use filters or search endpoints to find the committee you're looking for. Then you can use other committee endpoints to explore information about the committee that interests you. \n\n Financial information is organized by `committee_id`, so finding the committee you're interested in will lead you to more granular financial information. \n\n The committee endpoints include all FEC filers, even if they aren't registered as a committee. \n\n Officially, committees include the committees and organizations that file with the FEC. Several different types of organizations file financial reports with the FEC: \n\n *Campaign committees authorized by particular candidates to raise and spend funds in their campaigns. Non-party committees (e.g., PACs), some of which may be sponsored by corporations, unions, trade or membership groups, etc. Political party committees at the national, state, and local levels. Groups and individuals making only independent expenditures Corporations, unions, and other organizations making internal communications* \n\n The committee endpoints primarily use data from FEC registration Form 1 and Form 2."
				},
				{
					"name": "Dates",
					"value": "Dates",
					"description": "Reporting deadlines, election dates FEC meetings, events etc."
				},
				{
					"name": "Financial",
					"value": "Financial",
					"description": "Fetch key information about a committee's Form 3, Form 3X, or Form 3P financial reports. \n\n Most committees are required to summarize their financial activity in each filing; those summaries are included in these files. Generally, committees file reports on a quarterly or monthly basis, but some must also submit a report 12 days before primary elections. Therefore, during the primary season, the period covered by this file may be different for different committees. These totals also incorporate any changes made by committees, if any report covering the period is amended. \n\n Information is made available on the API as soon as it's processed. Keep in mind, complex paper filings take longer to process. \n\n The financial endpoints use data from FEC [form 5](https://www.fec.gov/pdf/forms/fecfrm5.pdf), for independent expenditors; or the summary and detailed summary pages of the FEC [Form 3](https://www.fec.gov/pdf/forms/fecfrm3.pdf), for House and Senate committees; [Form 3X](https://www.fec.gov/pdf/forms/fecfrm3x.pdf), for PACs and parties; and [Form 3P](https://www.fec.gov/pdf/forms/fecfrm3p.pdf), for presidential committees."
				},
				{
					"name": "Search",
					"value": "Search",
					"description": "Search for candidates, committees by name."
				},
				{
					"name": "Filings",
					"value": "Filings",
					"description": "All official records and reports filed by or delivered to the FEC. \n\n Note: because the filings data includes many records, counts for large result sets are approximate; you will want to page through the records until no records are returned."
				},
				{
					"name": "Receipts",
					"value": "Receipts",
					"description": "This collection of endpoints includes Schedule A records reported by a committee. Schedule A records describe itemized receipts, including contributions from individuals. If you are interested in contributions from individuals, use the /schedules/schedule_a/ endpoint. For a more complete description of all Schedule A records visit [About receipts data](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/about-receipts-data/). If you are interested in our \"is_individual\" methodology visit our [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology/). \n\n \n\n \n\n Schedule A is also available as a database dump file that is updated weekly on Sunday. The database dump files are here: https://www.fec.gov/files/bulk-downloads/index.html?prefix=bulk-downloads/data-dump/schedules/. The instructions are here: https://www.fec.gov/files//bulk-downloads/data-dump/schedules/README.txt. We cannot provide help with restoring the database dump files, but you can refer to this community led [group](https://groups.google.com/forum/#!forum/fec-data) for discussion."
				},
				{
					"name": "Disbursements",
					"value": "Disbursements",
					"description": "Schedule B filings describe itemized disbursements. This data explains how committees and other filers spend their money. These figures are reported as part of forms F3, F3X and F3P."
				},
				{
					"name": "Loans",
					"value": "Loans",
					"description": "Schedule C shows all loans, endorsements and loan guarantees a committee receives or makes."
				},
				{
					"name": "Debts",
					"value": "Debts",
					"description": "Schedule D, it shows debts and obligations owed to or by the committee that are required to be disclosed."
				},
				{
					"name": "Independent Expenditures",
					"value": "Independent Expenditures",
					"description": "Schedule E covers the line item expenditures for independent expenditures. For example, if a super PAC bought ads on TV to oppose a federal candidate, each ad purchase would be recorded here with the expenditure amount, name and id of the candidate, and whether the ad supported or opposed the candidate. \n\n An independent expenditure is an expenditure for a communication \"expressly advocating the election or defeat of a clearly identified candidate that is not made in cooperation, consultation, or concert with, or at the request or suggestion of, a candidate, a candidate’s authorized committee, or their agents, or a political party or its agents.\" \n\n Aggregates by candidate do not include 24 and 48 hour reports. This ensures we don't double count expenditures and the totals are more accurate. You can still find the information from 24 and 48 hour reports in `/schedule/schedule_e/`."
				},
				{
					"name": "Party Coordinated Expenditures",
					"value": "Party Coordinated Expenditures",
					"description": "Schedule F, it shows all special expenditures a national or state party committee makes in connection with the general election campaigns of federal candidates."
				},
				{
					"name": "Communication Cost",
					"value": "Communication Cost",
					"description": "Reports of communication costs by corporations and membership organizations from the FEC [F7 forms](https://www.fec.gov/pdf/forms/fecform7.pdf)."
				},
				{
					"name": "Electioneering",
					"value": "Electioneering",
					"description": "An electioneering communication is any broadcast, cable or satellite communication that fulfills each of the following conditions: \n\n _The communication refers to a clearly identified federal candidate._ \n\n _The communication is publicly distributed by a television station, radio station, cable television system or satellite system for a fee._ \n\n _The communication is distributed within 60 days prior to a general election or 30 days prior to a primary election to federal office._"
				},
				{
					"name": "Presidential",
					"value": "Presidential",
					"description": "Data supporting fec.gov's presidential map. \n\n For more information about the presidential map data available to download from fec.gov, please visit: https://www.fec.gov/campaign-finance-data/presidential-map-data/"
				},
				{
					"name": "Filer Resources",
					"value": "Filer Resources",
					"description": "Useful tools for those who file with the FEC. \n\n Look up RAD analyst with telephone extension by committee_id."
				},
				{
					"name": "Efiling",
					"value": "Efiling",
					"description": "Efiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints."
				},
				{
					"name": "Audit",
					"value": "Audit",
					"description": "The agency’s monitoring process may detect potential violations through a review of a committee’s reports or through a Commission audit. By law, all enforcement cases must remain confidential until they’re closed. \n\n The Commission is required by law to audit Presidential campaigns that accept public funds. In addition, the Commission audits a committee when it appears not to have met the threshold requirements for substantial compliance with the Federal Election Campaign Act. The audit determines whether the committee complied with limitations, prohibitions and disclosure requirements. \n\n These endpoints contain Final Audit Reports approved by the Commission since inception."
				},
				{
					"name": "Legal",
					"value": "Legal",
					"description": "Explore relevant statutes, regulations and Commission actions."
				}
			],
			"default": ""
		},
		...candidateDescription,
		...committeeDescription,
		...datesDescription,
		...financialDescription,
		...searchDescription,
		...filingsDescription,
		...receiptsDescription,
		...disbursementsDescription,
		...loansDescription,
		...debtsDescription,
		...independentExpendituresDescription,
		...partyCoordinatedExpendituresDescription,
		...communicationCostDescription,
		...electioneeringDescription,
		...presidentialDescription,
		...filerResourcesDescription,
		...efilingDescription,
		...auditDescription,
		...legalDescription
                ],
        };
}
