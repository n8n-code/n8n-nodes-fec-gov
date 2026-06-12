import type { INodeProperties } from 'n8n-workflow';

export const disbursementsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					]
				}
			},
			"options": [
				{
					"name": "GET Schedules Schedule B",
					"value": "GET Schedules Schedule B",
					"action": "GET Schedules Schedule B",
					"description": "\nSchedule B filings describe itemized disbursements. This data\nexplains how committees and other filers spend their money. These figures are\nreported as part of forms F3, F3X and F3P.\n\nThe data is divided in two-year periods, called `two_year_transaction_period`, which\nis derived from the `report_year` submitted of the corresponding form. If no value is supplied, the results will\ndefault to the most recent two-year period that is named after the ending,\neven-numbered year.\n\nDue to the large quantity of Schedule B filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `disbursement_date`, you might receive a page of\nresults with the following pagination information:\n\n```\npagination: {\n    pages: 965191,\n    per_page: 20,\n    count: 19303814,\n    last_indexes: {\n        last_index: \"230906248\",\n        last_disbursement_date: \"2014-07-04\"\n    }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=230906248` and\n`last_disbursement_date=2014-07-04` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date, e.g.\n`last_disbursement_date`), otherwise some resources may be unintentionally filtered out.\nThis resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule B data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_b/"
						}
					}
				},
				{
					"name": "GET Schedules Schedule B By Purpose",
					"value": "GET Schedules Schedule B By Purpose",
					"action": "GET Schedules Schedule B By Purpose",
					"description": "\nSchedule B disbursements aggregated by disbursement purpose category. To avoid double counting,\nmemoed items are not included.\nPurpose is a combination of transaction codes, category codes and disbursement description.\nInspect the `disbursement_purpose` sql function within the migrations for more details.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_b/by_purpose/"
						}
					}
				},
				{
					"name": "GET Schedules Schedule B By Recipient",
					"value": "GET Schedules Schedule B By Recipient",
					"action": "GET Schedules Schedule B By Recipient",
					"description": "\nSchedule B disbursements aggregated by recipient name. To avoid double counting,\nmemoed items are not included.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_b/by_recipient/"
						}
					}
				},
				{
					"name": "GET Schedules Schedule B By Recipient ID",
					"value": "GET Schedules Schedule B By Recipient ID",
					"action": "GET Schedules Schedule B By Recipient ID",
					"description": "\nSchedule B disbursements aggregated by recipient committee ID, if applicable.\nTo avoid double counting, memoed items are not included.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_b/by_recipient_id/"
						}
					}
				},
				{
					"name": "GET Schedules Schedule B Efile",
					"value": "GET Schedules Schedule B Efile",
					"action": "GET Schedules Schedule B Efile",
					"description": "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_b/efile/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /schedules/schedule_b/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Disbursement Description",
			"name": "disbursement_description",
			"description": "Description of disbursement",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "disbursement_description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Last Disbursement Date",
			"name": "last_disbursement_date",
			"description": "When sorting by `disbursement_date`, this is populated with the `disbursement_date` of the last result. However, you will need to pass the index of that last result to `last_index` to get the next page.",
			"default": null,
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_disbursement_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Spender Committee Designation",
			"name": "spender_committee_designation",
			"description": "The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "spender_committee_designation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Last Disbursement Amount",
			"name": "last_disbursement_amount",
			"description": "When sorting by `disbursement_amount`, this is populated with the `disbursement_amount` of the last result.  However, you will need to pass the index of that last result to `last_index` to get the next page.",
			"default": null,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_disbursement_amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Spender Committee Type",
			"name": "spender_committee_type",
			"description": "The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "spender_committee_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-disbursement_date",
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Two Year Transaction Period",
			"name": "two_year_transaction_period",
			"description": "\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "two_year_transaction_period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Disbursement Purpose Category",
			"name": "disbursement_purpose_category",
			"description": "Disbursement purpose category",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "disbursement_purpose_category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Recipient Name",
			"name": "recipient_name",
			"description": "Name of the entity receiving the disbursement",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipient_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Recipient State",
			"name": "recipient_state",
			"description": "State of recipient",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipient_state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Recipient City",
			"name": "recipient_city",
			"description": "City of recipient",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipient_city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Spender Committee Org Type",
			"name": "spender_committee_org_type",
			"description": "The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "spender_committee_org_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "Recipient Committee ID",
			"name": "recipient_committee_id",
			"description": "The FEC identifier should be represented here if the contributor is registered with the FEC.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipient_committee_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B"
					]
				}
			}
		},
		{
			"displayName": "GET /schedules/schedule_b/by_purpose/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
					]
				}
			}
		},
		{
			"displayName": "Purpose",
			"name": "purpose",
			"description": "Disbursement purpose category",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "purpose",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Purpose"
					]
				}
			}
		},
		{
			"displayName": "GET /schedules/schedule_b/by_recipient/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
					]
				}
			}
		},
		{
			"displayName": "Recipient Name",
			"name": "recipient_name",
			"description": "Name of the entity receiving the disbursement",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipient_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient"
					]
				}
			}
		},
		{
			"displayName": "GET /schedules/schedule_b/by_recipient_id/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
					]
				}
			}
		},
		{
			"displayName": "Recipient ID",
			"name": "recipient_id",
			"description": "The FEC identifier should be represented here if the entity receiving the disbursement is registered with the FEC.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipient_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B By Recipient ID"
					]
				}
			}
		},
		{
			"displayName": "GET /schedules/schedule_b/efile/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
					]
				}
			}
		},
		{
			"displayName": "Disbursement Description",
			"name": "disbursement_description",
			"description": "Description of disbursement",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "disbursement_description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-disbursement_date",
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
					]
				}
			}
		},
		{
			"displayName": "Min Date",
			"name": "min_date",
			"description": "When sorting by `disbursement_date`, this is populated with the         `disbursement_date` of the last result. However, you will need to pass the index         of that last result to `last_index` to get the next page.",
			"default": null,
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
					]
				}
			}
		},
		{
			"displayName": "Recipient State",
			"name": "recipient_state",
			"description": "State of recipient",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipient_state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
					]
				}
			}
		},
		{
			"displayName": "Recipient City",
			"name": "recipient_city",
			"description": "City of recipient",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipient_city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
					]
				}
			}
		},
		{
			"displayName": "Min Amount",
			"name": "min_amount",
			"description": "Filter for all amounts less than a value.",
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
					]
				}
			}
		},
		{
			"displayName": "Max Date",
			"name": "max_date",
			"description": "When sorting by `disbursement_date`, this is populated with the         `disbursement_date` of the last result. However, you will need to pass the index         of that last result to `last_index` to get the next page.",
			"default": null,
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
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
						"Disbursements"
					],
					"operation": [
						"GET Schedules Schedule B Efile"
					]
				}
			}
		},
];
