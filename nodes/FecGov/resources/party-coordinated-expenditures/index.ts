import type { INodeProperties } from 'n8n-workflow';

export const partyCoordinatedExpendituresDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Party Coordinated Expenditures"
					]
				}
			},
			"options": [
				{
					"name": "GET Schedules Schedule F",
					"value": "GET Schedules Schedule F",
					"action": "GET Schedules Schedule F",
					"description": "\nSchedule F, it shows all special expenditures a national or state party committee\nmakes in connection with the general election campaigns of federal candidates.\n\nThese coordinated party expenditures do not count against the contribution limits but are subject to other limits,\nthese limits are detailed in Chapter 7 of the FEC Campaign Guide for Political Party Committees.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/schedules/schedule_f/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /schedules/schedule_f/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
					]
				}
			}
		},
		{
			"displayName": "Payee Name",
			"name": "payee_name",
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "expenditure_date",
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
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
						"Party Coordinated Expenditures"
					],
					"operation": [
						"GET Schedules Schedule F"
					]
				}
			}
		},
];
