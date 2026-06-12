import type { INodeProperties } from 'n8n-workflow';

export const communicationCostDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Communication Cost"
					]
				}
			},
			"options": [
				{
					"name": "GET Communication Costs",
					"value": "GET Communication Costs",
					"action": "GET Communication Costs",
					"description": "\n52 U.S.C. 30118 allows \"communications by a corporation to its stockholders and executive or administrative personnel and their families or by a labor organization to its members and their families on any subject,\" including the express advocacy of the election or defeat of any Federal candidate.  The costs of such communications must be reported to the Federal Election Commission under certain circumstances.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communication_costs/"
						}
					}
				},
				{
					"name": "GET Communication Costs Aggregates",
					"value": "GET Communication Costs Aggregates",
					"action": "GET Communication Costs Aggregates",
					"description": "Communication cost aggregated by candidate ID and committee ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communication_costs/aggregates/"
						}
					}
				},
				{
					"name": "GET Communication Costs By Candidate",
					"value": "GET Communication Costs By Candidate",
					"action": "GET Communication Costs By Candidate",
					"description": "Communication cost aggregated by candidate ID and committee ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communication_costs/by_candidate/"
						}
					}
				},
				{
					"name": "GET Communication Costs Totals By Candidate",
					"value": "GET Communication Costs Totals By Candidate",
					"action": "GET Communication Costs Totals By Candidate",
					"description": "\nTotal communications costs aggregated across committees on supported or opposed candidates by cycle or candidate election year.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communication_costs/totals/by_candidate/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /communication_costs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
					]
				}
			}
		},
		{
			"displayName": "Support Oppose Indicator",
			"name": "support_oppose_indicator",
			"description": "Support or opposition",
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs"
					]
				}
			}
		},
		{
			"displayName": "GET /communication_costs/aggregates/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
					]
				}
			}
		},
		{
			"displayName": "Support Oppose Indicator",
			"name": "support_oppose_indicator",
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
					"property": "support_oppose_indicator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Aggregates"
					]
				}
			}
		},
		{
			"displayName": "GET /communication_costs/by_candidate/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs By Candidate"
					]
				}
			}
		},
		{
			"displayName": "GET /communication_costs/totals/by_candidate/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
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
						"Communication Cost"
					],
					"operation": [
						"GET Communication Costs Totals By Candidate"
					]
				}
			}
		},
];
