import type { INodeProperties } from 'n8n-workflow';

export const loansDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Loans"
					]
				}
			},
			"options": [
				{
					"name": "GET Schedules Schedule C",
					"value": "GET Schedules Schedule C",
					"action": "GET Schedules Schedule C",
					"description": "\nSchedule C shows all loans, endorsements and loan guarantees a committee\nreceives or makes.\n\nThe committee continues to report the loan until it is repaid.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_c/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /schedules/schedule_c/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Min Incurred Date",
			"name": "min_incurred_date",
			"description": "\nMinimum incurred date\n",
			"default": null,
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_incurred_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Candidate Name",
			"name": "candidate_name",
			"description": "Name of candidate running for office",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "candidate_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Max Amount",
			"name": "max_amount",
			"description": "\nFilter for all amounts less than a value.\n",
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Sort Nulls Last",
			"name": "sort_nulls_last",
			"description": "Toggle that sorts null values last",
			"default": true,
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Line Number",
			"name": "line_number",
			"description": "\nFilter for form and line number using the following format:\n`FORM-LINENUMBER`.  For example an argument such as `F3X-16` would filter\ndown to all entries from form `F3X` line number `16`.\n",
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Max Incurred Date",
			"name": "max_incurred_date",
			"description": "\nMaximum incurred date\n",
			"default": null,
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_incurred_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Loan Source Name",
			"name": "loan_source_name",
			"description": "Source of the loan (i.e., bank loan, brokerage account, credit card, home equity line of credit,               other line of credit, or personal funds of the candidate",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "loan_source_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-incurred_date",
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Max Payment To Date",
			"name": "max_payment_to_date",
			"description": "\nMaximum payment to date\n",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_payment_to_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Min Payment To Date",
			"name": "min_payment_to_date",
			"description": "\nMinimum payment to date\n",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_payment_to_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
		{
			"displayName": "Min Amount",
			"name": "min_amount",
			"description": "\nFilter for all amounts greater than a value.\n",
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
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
						"Loans"
					],
					"operation": [
						"GET Schedules Schedule C"
					]
				}
			}
		},
];
