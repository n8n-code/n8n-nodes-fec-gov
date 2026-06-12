import type { INodeProperties } from 'n8n-workflow';

export const independentExpendituresDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					]
				}
			},
			"options": [
				{
					"name": "GET Schedules Schedule E",
					"value": "GET Schedules Schedule E",
					"action": "GET Schedules Schedule E",
					"description": "\nSchedule E covers the line item expenditures for independent expenditures. For example, if a super PAC\nbought ads on TV to oppose a federal candidate, each ad purchase would be recorded here with\nthe expenditure amount, name and id of the candidate, and whether the ad supported or opposed the candidate.\n\nAn independent expenditure is an expenditure for a communication \"expressly advocating the election or\ndefeat of a clearly identified candidate that is not made in cooperation, consultation, or concert with,\nor at the request or suggestion of, a candidate, a candidate’s authorized committee, or their agents, or\na political party or its agents.\"\n\nAggregates by candidate do not include 24 and 48 hour reports. This ensures we don't double count expenditures\nand the totals are more accurate. You can still find the information from 24 and 48 hour reports in\n`/schedule/schedule_e/`.\n\nDue to the large quantity of Schedule E filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `expenditure_amount`, you might receive a page of\nresults with the following pagination information:\n\n```\n \"pagination\": {\n    \"count\": 152623,\n    \"last_indexes\": {\n      \"last_index\": \"3023037\",\n      \"last_expenditure_amount\": -17348.5\n    },\n    \"per_page\": 20,\n    \"pages\": 7632\n  }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=3023037` and\n`last_expenditure_amount=` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date,\ne.g. `last_disbursement_date`), otherwise some resources may be unintentionally\nfiltered out.  This resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule E data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_e/"
						}
					}
				},
				{
					"name": "GET Schedules Schedule E By Candidate",
					"value": "GET Schedules Schedule E By Candidate",
					"action": "GET Schedules Schedule E By Candidate",
					"description": "\nSchedule E receipts aggregated by recipient candidate. To avoid double\ncounting, memoed items are not included.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_e/by_candidate/"
						}
					}
				},
				{
					"name": "GET Schedules Schedule E Efile",
					"value": "GET Schedules Schedule E Efile",
					"action": "GET Schedules Schedule E Efile",
					"description": "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_e/efile/"
						}
					}
				},
				{
					"name": "GET Schedules Schedule E Totals By Candidate",
					"value": "GET Schedules Schedule E Totals By Candidate",
					"action": "GET Schedules Schedule E Totals By Candidate",
					"description": "\nTotal independent expenditure on supported or opposed candidates by cycle or candidate election year.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_e/totals/by_candidate/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /schedules/schedule_e/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Max Dissemination Date",
			"name": "max_dissemination_date",
			"description": "Selects all items distributed by this committee before this date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_dissemination_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Sort Hide Null",
			"name": "sort_hide_null",
			"description": "Hide null values on sorted column(s).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_hide_null",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Payee Name",
			"name": "payee_name",
			"description": "\nName of the entity that received the payment.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "payee_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Q Spender",
			"name": "q_spender",
			"description": "\nKeyword search for spender name or ID\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "q_spender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "per_page",
			"description": "The number of results returned per page. Defaults to 20.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Last Index",
			"name": "last_index",
			"description": "Index of last result from previous page",
			"default": null,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_index",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Min Dissemination Date",
			"name": "min_dissemination_date",
			"description": "Selects all items distributed by this committee after this date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_dissemination_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Candidate Office State",
			"name": "candidate_office_state",
			"description": "US state or territory",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_office_state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "api_key",
			"required": true,
			"description": "\nAPI key for https://api.data.gov. Get one at https://api.data.gov/signup.\n",
			"default": "DEMO_KEY",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Filing Form",
			"name": "filing_form",
			"description": "The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "filing_form",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Sort Null Only",
			"name": "sort_null_only",
			"description": "Toggle that filters out all rows having sort column that is non-null",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_null_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Max Amount",
			"name": "max_amount",
			"description": "Filter for all amounts less than a value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Max Image Number",
			"name": "max_image_number",
			"description": "Maxium image number of the page where the schedule item is reported",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_image_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Min Filing Date",
			"name": "min_filing_date",
			"description": "\nSelects all filings received after this date\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_filing_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Cycle",
			"name": "cycle",
			"description": "\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "cycle",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Sort Nulls Last",
			"name": "sort_nulls_last",
			"description": "Toggle that sorts null values last",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_nulls_last",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Support Oppose Indicator",
			"name": "support_oppose_indicator",
			"description": "Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "support_oppose_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Candidate Office",
			"name": "candidate_office",
			"description": "Federal office candidate runs for: H, S or P",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Is Notice",
			"name": "is_notice",
			"description": "\nRecord filed as 24- or 48-hour notice.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_notice",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Line Number",
			"name": "line_number",
			"description": "Filter for form and line number using the following format: `FORM-LINENUMBER`.  For example an argument such as `F3X-16` would filter down to all entries from form `F3X` line number `16`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "line_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Last Expenditure Amount",
			"name": "last_expenditure_amount",
			"description": "\nWhen sorting by `expenditure_amount`,\nthis is populated with the `expenditure_amount` of the last result.\nHowever, you will need to pass the index of that last result to\n`last_index` to get the next page.\n",
			"default": null,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_expenditure_amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Last Expenditure Date",
			"name": "last_expenditure_date",
			"description": "\nWhen sorting by `expenditure_date`,\nthis is populated with the `expenditure_date` of the last result.\nHowever, you will need to pass the index of that last result to\n`last_index` to get the next page.\n",
			"default": null,
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_expenditure_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Candidate ID",
			"name": "candidate_id",
			"description": "\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Last Office Total Ytd",
			"name": "last_office_total_ytd",
			"description": "\nWhen sorting by `office_total_ytd`,\nthis is populated with the `office_total_ytd` of the last result.\nHowever, you will need to pass the index of that last result to\n`last_index` to get the next page.'\n",
			"default": null,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_office_total_ytd",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Last Support Oppose Indicator",
			"name": "last_support_oppose_indicator",
			"description": "\nWhen sorting by `support_oppose_indicator`,\nthis is populated with the `support_oppose_indicator` of the last result.\nHowever, you will need to pass the index of that last result to `last_index`\nto get the next page.'\n",
			"default": null,
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_support_oppose_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Min Date",
			"name": "min_date",
			"description": "Minimum date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Candidate Party",
			"name": "candidate_party",
			"description": "Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_party",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Committee ID",
			"name": "committee_id",
			"description": "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "committee_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Min Image Number",
			"name": "min_image_number",
			"description": "Minium image number of the page where the schedule item is reported",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_image_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Max Filing Date",
			"name": "max_filing_date",
			"description": "\nSelects all filings received before this date\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_filing_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Candidate Office District",
			"name": "candidate_office_district",
			"description": "Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_office_district",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Min Amount",
			"name": "min_amount",
			"description": "Filter for all amounts greater than a value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Image Number",
			"name": "image_number",
			"description": "\nAn unique identifier for each page where the electronic or paper filing is reported.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "image_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-expenditure_date",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Max Date",
			"name": "max_date",
			"description": "Maximum date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "Most Recent",
			"name": "most_recent",
			"description": "\nThe report associated with the transaction is either new or is the most-recently filed amendment. Undetermined version (`null`) is always included.\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "most_recent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyheaderauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyHeaderAuth (header: X-Api-Key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikeyqueryauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyQueryAuth (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apiKey (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E"
					]
				}
			}
		},
		{
			"displayName": "GET /schedules/schedule_e/by_candidate/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "Federal office candidate runs for: H, S or P",
			"default": "house",
			"type": "options",
			"options": [
				{
					"name": "House",
					"value": "house"
				},
				{
					"name": "Senate",
					"value": "senate"
				},
				{
					"name": "President",
					"value": "president"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Candidate ID",
			"name": "candidate_id",
			"description": "\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Cycle",
			"name": "cycle",
			"description": "\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "cycle",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "District",
			"name": "district",
			"description": "Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "district",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "US state or territory where a candidate runs for office",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "For paginating through results, starting at page 1",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Support Oppose",
			"name": "support_oppose",
			"description": "Support or opposition",
			"default": "S",
			"type": "options",
			"options": [
				{
					"name": "S",
					"value": "S"
				},
				{
					"name": "O",
					"value": "O"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "support_oppose",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Election Full",
			"name": "election_full",
			"description": "`True` indicates that full election period of a candidate.\n`False` indicates that two year election cycle.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "election_full",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Committee ID",
			"name": "committee_id",
			"description": "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "committee_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Sort Hide Null",
			"name": "sort_hide_null",
			"description": "Hide null values on sorted column(s).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_hide_null",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Sort Nulls Last",
			"name": "sort_nulls_last",
			"description": "Toggle that sorts null values last",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_nulls_last",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "api_key",
			"required": true,
			"description": "\nAPI key for https://api.data.gov. Get one at https://api.data.gov/signup.\n",
			"default": "DEMO_KEY",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Sort Null Only",
			"name": "sort_null_only",
			"description": "Toggle that filters out all rows having sort column that is non-null",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_null_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "per_page",
			"description": "The number of results returned per page. Defaults to 20.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": null,
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyheaderauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyHeaderAuth (header: X-Api-Key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikeyqueryauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyQueryAuth (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apiKey (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E By Candidate"
					]
				}
			}
		},
		{
			"displayName": "GET /schedules/schedule_e/efile/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Spender Name",
			"name": "spender_name",
			"description": "The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "spender_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Min Expenditure Date",
			"name": "min_expenditure_date",
			"description": "Selects all items expended by this committee after this date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_expenditure_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Sort Nulls Last",
			"name": "sort_nulls_last",
			"description": "Toggle that sorts null values last",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_nulls_last",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Max Dissemination Date",
			"name": "max_dissemination_date",
			"description": "Selects all items distributed by this committee before this date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_dissemination_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Support Oppose Indicator",
			"name": "support_oppose_indicator",
			"description": "Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "support_oppose_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Sort Hide Null",
			"name": "sort_hide_null",
			"description": "Hide null values on sorted column(s).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_hide_null",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Candidate Office",
			"name": "candidate_office",
			"description": "Federal office candidate runs for: H, S or P",
			"default": "",
			"type": "options",
			"options": [
				{
					"name": "",
					"value": ""
				},
				{
					"name": "H",
					"value": "H"
				},
				{
					"name": "S",
					"value": "S"
				},
				{
					"name": "P",
					"value": "P"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Is Notice",
			"name": "is_notice",
			"description": "\nRecord filed as 24- or 48-hour notice.\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_notice",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Payee Name",
			"name": "payee_name",
			"description": "\nName of the entity that received the payment.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "payee_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "per_page",
			"description": "The number of results returned per page. Defaults to 20.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Candidate Search",
			"name": "candidate_search",
			"description": "\nSearch for candidates by candiate id or candidate first or last name\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Max Expenditure Amount",
			"name": "max_expenditure_amount",
			"description": "Selects all items expended by this committee less than this amount",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_expenditure_amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Min Dissemination Date",
			"name": "min_dissemination_date",
			"description": "Selects all items distributed by this committee after this date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_dissemination_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Min Filed Date",
			"name": "min_filed_date",
			"description": "Timestamp of electronic or paper record that FEC received",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_filed_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Candidate ID",
			"name": "candidate_id",
			"description": "\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Candidate Office State",
			"name": "candidate_office_state",
			"description": "US state or territory where a candidate runs for office",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_office_state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Max Filed Date",
			"name": "max_filed_date",
			"description": "Timestamp of electronic or paper record that FEC received",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_filed_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "For paginating through results, starting at page 1",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Min Expenditure Amount",
			"name": "min_expenditure_amount",
			"description": "Selects all items expended by this committee greater than this amount",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_expenditure_amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Committee ID",
			"name": "committee_id",
			"description": "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "committee_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Candidate Party",
			"name": "candidate_party",
			"description": "Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_party",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "api_key",
			"required": true,
			"description": "\nAPI key for https://api.data.gov. Get one at https://api.data.gov/signup.\n",
			"default": "DEMO_KEY",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Max Expenditure Date",
			"name": "max_expenditure_date",
			"description": "Selects all items expended by this committee before this date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_expenditure_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Filing Form",
			"name": "filing_form",
			"description": "The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "filing_form",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Sort Null Only",
			"name": "sort_null_only",
			"description": "Toggle that filters out all rows having sort column that is non-null",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_null_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Candidate Office District",
			"name": "candidate_office_district",
			"description": "Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_office_district",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Image Number",
			"name": "image_number",
			"description": "\nAn unique identifier for each page where the electronic or paper filing is reported.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "image_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-expenditure_date",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "Most Recent",
			"name": "most_recent",
			"description": "\nThe report associated with the transaction is either new or is the most-recently filed amendment. Undetermined version (`null`) is always included.\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "most_recent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyheaderauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyHeaderAuth (header: X-Api-Key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikeyqueryauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyQueryAuth (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apiKey (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Efile"
					]
				}
			}
		},
		{
			"displayName": "GET /schedules/schedule_e/totals/by_candidate/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Candidate ID",
			"name": "candidate_id",
			"description": "\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Sort Nulls Last",
			"name": "sort_nulls_last",
			"description": "Toggle that sorts null values last",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_nulls_last",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "For paginating through results, starting at page 1",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Cycle",
			"name": "cycle",
			"description": "\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "cycle",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Sort Hide Null",
			"name": "sort_hide_null",
			"description": "Hide null values on sorted column(s).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_hide_null",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Election Full",
			"name": "election_full",
			"description": "`True` indicates that full election period of a candidate.\n`False` indicates that two year election cycle.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "election_full",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "api_key",
			"required": true,
			"description": "\nAPI key for https://api.data.gov. Get one at https://api.data.gov/signup.\n",
			"default": "DEMO_KEY",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Sort Null Only",
			"name": "sort_null_only",
			"description": "Toggle that filters out all rows having sort column that is non-null",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_null_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "per_page",
			"description": "The number of results returned per page. Defaults to 20.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": null,
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyheaderauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyHeaderAuth (header: X-Api-Key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikeyqueryauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyQueryAuth (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apiKey (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Independent Expenditures"
					],
					"operation": [
						"GET Schedules Schedule E Totals By Candidate"
					]
				}
			}
		},
];
