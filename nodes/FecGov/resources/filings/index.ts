import type { INodeProperties } from 'n8n-workflow';

export const filingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					]
				}
			},
			"options": [
				{
					"name": "GET Candidate Filings",
					"value": "GET Candidate Filings",
					"action": "GET Candidate Filings",
					"description": "\nAll official records and reports filed by or delivered to the FEC.\n\nNote: because the filings data includes many records, counts for large\nresult sets are approximate; you will want to page through the records until no records are returned.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/candidate/{{$parameter[\"candidate_id\"]}}/filings/"
						}
					}
				},
				{
					"name": "GET Committee Filings",
					"value": "GET Committee Filings",
					"action": "GET Committee Filings",
					"description": "\nAll official records and reports filed by or delivered to the FEC.\n\nNote: because the filings data includes many records, counts for large\nresult sets are approximate; you will want to page through the records until no records are returned.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/committee/{{$parameter[\"committee_id\"]}}/filings/"
						}
					}
				},
				{
					"name": "GET Filings",
					"value": "GET Filings",
					"action": "GET Filings",
					"description": "\nAll official records and reports filed by or delivered to the FEC.\n\nNote: because the filings data includes many records, counts for large\nresult sets are approximate; you will want to page through the records until no records are returned.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/filings/"
						}
					}
				},
				{
					"name": "GET Operations Log",
					"value": "GET Operations Log",
					"action": "GET Operations Log",
					"description": "\nThe Operations log contains details of each report loaded into the database. It is primarily\nused as status check to determine when all of the data processes, from initial entry through\nreview are complete.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/operations-log/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /candidate/{candidate_id}/filings/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "Federal office candidate runs for: H, S or P",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "File Number",
			"name": "file_number",
			"description": "Filing ID number",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "file_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Form Category",
			"name": "form_category",
			"description": "\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "form_category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "District",
			"name": "district",
			"description": "Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Document Type",
			"name": "document_type",
			"description": "\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "document_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "US state or territory where a candidate runs for office",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Amendment Indicator",
			"name": "amendment_indicator",
			"description": "Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "amendment_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Is Amended",
			"name": "is_amended",
			"description": "\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_amended",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Filer Type",
			"name": "filer_type",
			"description": "The method used to file with the FEC, either electronic or on paper.",
			"default": "e-file",
			"type": "options",
			"options": [
				{
					"name": "E File",
					"value": "e-file"
				},
				{
					"name": "Paper",
					"value": "paper"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filer_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Max Receipt Date",
			"name": "max_receipt_date",
			"description": "\nSelects all filings received before this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_receipt_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Primary General Indicator",
			"name": "primary_general_indicator",
			"description": "\nPrimary, general or special election indicator.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "primary_general_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Request Type",
			"name": "request_type",
			"description": "Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "request_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Report Year",
			"name": "report_year",
			"description": "\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Form Type",
			"name": "form_type",
			"description": "The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "form_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Committee Type",
			"name": "committee_type",
			"description": "The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "committee_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Beginning Image Number",
			"name": "beginning_image_number",
			"description": "\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "beginning_image_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "\nProvide a field to sort by. Use `-` for descending order. ex: `-case_no`\n",
			"default": "[\n  \"-receipt_date\"\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Min Receipt Date",
			"name": "min_receipt_date",
			"description": "\nSelects all filings received after this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_receipt_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Q Filer",
			"name": "q_filer",
			"description": "\nKeyword search for filer name or ID\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "q_filer",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Report Type",
			"name": "report_type",
			"description": "Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Party",
			"name": "party",
			"description": "Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "party",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Most Recent",
			"name": "most_recent",
			"description": "\nReport is either new or is the most-recently filed amendment\n",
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "Candidate ID",
			"name": "candidate_id",
			"required": true,
			"description": "\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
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
						"Filings"
					],
					"operation": [
						"GET Candidate Filings"
					]
				}
			}
		},
		{
			"displayName": "GET /committee/{committee_id}/filings/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "Federal office candidate runs for: H, S or P",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "File Number",
			"name": "file_number",
			"description": "Filing ID number",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "file_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Form Category",
			"name": "form_category",
			"description": "\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "form_category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "District",
			"name": "district",
			"description": "Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Document Type",
			"name": "document_type",
			"description": "\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "document_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "US state or territory where a candidate runs for office",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Amendment Indicator",
			"name": "amendment_indicator",
			"description": "Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "amendment_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Is Amended",
			"name": "is_amended",
			"description": "\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_amended",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Filer Type",
			"name": "filer_type",
			"description": "The method used to file with the FEC, either electronic or on paper.",
			"default": "e-file",
			"type": "options",
			"options": [
				{
					"name": "E File",
					"value": "e-file"
				},
				{
					"name": "Paper",
					"value": "paper"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filer_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Max Receipt Date",
			"name": "max_receipt_date",
			"description": "\nSelects all filings received before this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_receipt_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Primary General Indicator",
			"name": "primary_general_indicator",
			"description": "\nPrimary, general or special election indicator.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "primary_general_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Request Type",
			"name": "request_type",
			"description": "Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "request_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Report Year",
			"name": "report_year",
			"description": "\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Form Type",
			"name": "form_type",
			"description": "The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "form_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Committee Type",
			"name": "committee_type",
			"description": "The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "committee_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Beginning Image Number",
			"name": "beginning_image_number",
			"description": "\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "beginning_image_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "\nProvide a field to sort by. Use `-` for descending order. ex: `-case_no`\n",
			"default": "[\n  \"-receipt_date\"\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Min Receipt Date",
			"name": "min_receipt_date",
			"description": "\nSelects all filings received after this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_receipt_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Q Filer",
			"name": "q_filer",
			"description": "\nKeyword search for filer name or ID\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "q_filer",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Report Type",
			"name": "report_type",
			"description": "Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Party",
			"name": "party",
			"description": "Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "party",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Most Recent",
			"name": "most_recent",
			"description": "\nReport is either new or is the most-recently filed amendment\n",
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "Committee ID",
			"name": "committee_id",
			"required": true,
			"description": "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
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
						"Filings"
					],
					"operation": [
						"GET Committee Filings"
					]
				}
			}
		},
		{
			"displayName": "GET /filings/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "Federal office candidate runs for: H, S or P",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "File Number",
			"name": "file_number",
			"description": "Filing ID number",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "file_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Form Category",
			"name": "form_category",
			"description": "\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "form_category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "District",
			"name": "district",
			"description": "Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Document Type",
			"name": "document_type",
			"description": "\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "document_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "US state or territory where a candidate runs for office",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Amendment Indicator",
			"name": "amendment_indicator",
			"description": "Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "amendment_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Is Amended",
			"name": "is_amended",
			"description": "\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_amended",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Filer Type",
			"name": "filer_type",
			"description": "The method used to file with the FEC, either electronic or on paper.",
			"default": "e-file",
			"type": "options",
			"options": [
				{
					"name": "E File",
					"value": "e-file"
				},
				{
					"name": "Paper",
					"value": "paper"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filer_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Max Receipt Date",
			"name": "max_receipt_date",
			"description": "\nSelects all filings received before this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_receipt_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Primary General Indicator",
			"name": "primary_general_indicator",
			"description": "\nPrimary, general or special election indicator.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "primary_general_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Request Type",
			"name": "request_type",
			"description": "Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "request_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Report Year",
			"name": "report_year",
			"description": "\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Form Type",
			"name": "form_type",
			"description": "The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "form_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Committee Type",
			"name": "committee_type",
			"description": "The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "committee_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Beginning Image Number",
			"name": "beginning_image_number",
			"description": "\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "beginning_image_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "\nProvide a field to sort by. Use `-` for descending order. ex: `-case_no`\n",
			"default": "[\n  \"-receipt_date\"\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Min Receipt Date",
			"name": "min_receipt_date",
			"description": "\nSelects all filings received after this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_receipt_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Q Filer",
			"name": "q_filer",
			"description": "\nKeyword search for filer name or ID\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "q_filer",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Report Type",
			"name": "report_type",
			"description": "Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Party",
			"name": "party",
			"description": "Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "party",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "Most Recent",
			"name": "most_recent",
			"description": "\nReport is either new or is the most-recently filed amendment\n",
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
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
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
						"Filings"
					],
					"operation": [
						"GET Filings"
					]
				}
			}
		},
		{
			"displayName": "GET /operations-log/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Max Coverage End Date",
			"name": "max_coverage_end_date",
			"description": "\nEnding date of the reporting period before this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_coverage_end_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Amendment Indicator",
			"name": "amendment_indicator",
			"description": "Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "amendment_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Max Receipt Date",
			"name": "max_receipt_date",
			"description": "\nSelects all filings received before this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_receipt_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Min Transaction Data Complete Date",
			"name": "min_transaction_data_complete_date",
			"description": "\nSelect all filings processed completely after this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_transaction_data_complete_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Form Type",
			"name": "form_type",
			"description": "The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "form_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Max Transaction Data Complete Date",
			"name": "max_transaction_data_complete_date",
			"description": "\nSelect all filings processed completely before this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_transaction_data_complete_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Beginning Image Number",
			"name": "beginning_image_number",
			"description": "\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "beginning_image_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Min Coverage End Date",
			"name": "min_coverage_end_date",
			"description": "\nEnding date of the reporting period after this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_coverage_end_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "\nProvide a field to sort by. Use `-` for descending order. ex: `-case_no`\n",
			"default": "[\n  \"-report_year\"\n]",
			"type": "json",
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Min Receipt Date",
			"name": "min_receipt_date",
			"description": "\nSelects all filings received after this date(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_receipt_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Candidate Committee ID",
			"name": "candidate_committee_id",
			"description": "\nA unique identifier of the registered filer.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_committee_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Report Type",
			"name": "report_type",
			"description": "Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Report Year",
			"name": "report_year",
			"description": "\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
		{
			"displayName": "Status Num",
			"name": "status_num",
			"description": "\nStatus of the transactional report.\n    -0- Transaction is entered \n          into the system.\n          But not verified.\n    -1- Transaction is verified.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "status_num",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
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
						"Filings"
					],
					"operation": [
						"GET Operations Log"
					]
				}
			}
		},
];
