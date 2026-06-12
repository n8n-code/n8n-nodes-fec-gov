import type { INodeProperties } from 'n8n-workflow';

export const datesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					]
				}
			},
			"options": [
				{
					"name": "GET Calendar Dates",
					"value": "GET Calendar Dates",
					"action": "GET Calendar Dates",
					"description": "\nCombines the election and reporting dates with Commission meetings, conferences, outreach, Advisory Opinions, rules, litigation dates and other\nevents into one calendar.\n\nState and report type filtering is no longer available.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calendar-dates/"
						}
					}
				},
				{
					"name": "GET Calendar Dates Export",
					"value": "GET Calendar Dates Export",
					"action": "GET Calendar Dates Export",
					"description": "\nReturns CSV or ICS for downloading directly into calendar applications like Google, Outlook or other applications.\n\nCombines the election and reporting dates with Commission meetings, conferences, outreach, Advisory Opinions, rules, litigation dates and other\nevents into one calendar.\n\nState filtering now applies to elections, reports and reporting periods.\n\nPresidential pre-primary report due dates are not shown on even years.\nFilers generally opt to file monthly rather than submit over 50 pre-primary election\nreports. All reporting deadlines are available at /reporting-dates/ for reference.\n\nThis is [the sql function](https://github.com/fecgov/openFEC/blob/develop/data/migrations/V40__omnibus_dates.sql)\nthat creates the calendar.\n\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calendar-dates/export/"
						}
					}
				},
				{
					"name": "GET Election Dates",
					"value": "GET Election Dates",
					"action": "GET Election Dates",
					"description": "\nFEC election dates since 1995.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/election-dates/"
						}
					}
				},
				{
					"name": "GET Reporting Dates",
					"value": "GET Reporting Dates",
					"action": "GET Reporting Dates",
					"description": "\nFEC election dates since 1995.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/reporting-dates/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /calendar-dates/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Min Start Date",
			"name": "min_start_date",
			"description": "\nThe minimum start date.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_start_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Calendar Category ID",
			"name": "calendar_category_id",
			"description": "\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "calendar_category_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Min End Date",
			"name": "min_end_date",
			"description": "\nThe minimum end date.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_end_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Event ID",
			"name": "event_id",
			"description": "An unique ID for an event. Useful for downloading a single event to your calendar. This ID is not a permanent, persistent ID.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "event_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"description": "Brief description of event",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-start_date",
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Max End Date",
			"name": "max_end_date",
			"description": "\nThe maximum end date.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_end_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Summary",
			"name": "summary",
			"description": "Longer description of event",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "summary",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "Max Start Date",
			"name": "max_start_date",
			"description": "\nThe maximum start date.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_start_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates"
					]
				}
			}
		},
		{
			"displayName": "GET /calendar-dates/export/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Renderer",
			"name": "renderer",
			"default": "ics",
			"type": "options",
			"options": [
				{
					"name": "Ics",
					"value": "ics"
				},
				{
					"name": "CSV",
					"value": "csv"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "renderer",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Min Start Date",
			"name": "min_start_date",
			"description": "\nThe minimum start date.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_start_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Calendar Category ID",
			"name": "calendar_category_id",
			"description": "\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "calendar_category_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Min End Date",
			"name": "min_end_date",
			"description": "\nThe minimum end date.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_end_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Event ID",
			"name": "event_id",
			"description": "An unique ID for an event. Useful for downloading a single event to your calendar. This ID is not a permanent, persistent ID.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "event_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"description": "Brief description of event",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-start_date",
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Max End Date",
			"name": "max_end_date",
			"description": "\nThe maximum end date.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_end_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Summary",
			"name": "summary",
			"description": "Longer description of event",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "summary",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "Max Start Date",
			"name": "max_start_date",
			"description": "\nThe maximum start date.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_start_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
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
						"Dates"
					],
					"operation": [
						"GET Calendar Dates Export"
					]
				}
			}
		},
		{
			"displayName": "GET /election-dates/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Max Update Date",
			"name": "max_update_date",
			"description": "\nThe maximum date this record was last updated.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_update_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Max Primary General Date",
			"name": "max_primary_general_date",
			"description": "\nThe maximum date of primary or general election.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_primary_general_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Min Update Date",
			"name": "min_update_date",
			"description": "\nThe minimum date this record was last updated.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_update_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Max Create Date",
			"name": "max_create_date",
			"description": "\nThe maximum date this record was added to the system.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_create_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Min Election Date",
			"name": "min_election_date",
			"description": "\nThe minimum date of election.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_election_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Election Party",
			"name": "election_party",
			"description": "\nParty, if applicable.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "election_party",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Election Type ID",
			"name": "election_type_id",
			"description": "\nElection type id\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "election_type_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Min Create Date",
			"name": "min_create_date",
			"description": "\nThe minimum date this record was added to the system.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_create_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Min Primary General Date",
			"name": "min_primary_general_date",
			"description": "\nThe minimum date of primary or general election.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_primary_general_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Election Year",
			"name": "election_year",
			"description": "Year of election",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "election_year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Election District",
			"name": "election_district",
			"description": "\nHouse district of the office sought, if applicable.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "election_district",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Office Sought",
			"name": "office_sought",
			"description": "\nHouse, Senate or presidential office.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "office_sought",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Max Election Date",
			"name": "max_election_date",
			"description": "\nThe maximum date of election.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_election_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-election_date",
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "Election State",
			"name": "election_state",
			"description": "\nState or territory of the office sought.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "election_state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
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
						"Dates"
					],
					"operation": [
						"GET Election Dates"
					]
				}
			}
		},
		{
			"displayName": "GET /reporting-dates/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
					]
				}
			}
		},
		{
			"displayName": "Max Update Date",
			"name": "max_update_date",
			"description": "\nThe maximum date this record was last updated.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_update_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
					]
				}
			}
		},
		{
			"displayName": "Max Due Date",
			"name": "max_due_date",
			"description": "\nThe maximum date the report is due.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_due_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
					]
				}
			}
		},
		{
			"displayName": "Min Create Date",
			"name": "min_create_date",
			"description": "\nThe minimum date this record was added to the system.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_create_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
					]
				}
			}
		},
		{
			"displayName": "Min Due Date",
			"name": "min_due_date",
			"description": "\nThe minimum date the report is due.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_due_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
					]
				}
			}
		},
		{
			"displayName": "Min Update Date",
			"name": "min_update_date",
			"description": "\nThe minimum date this record was last updated.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "min_update_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
					]
				}
			}
		},
		{
			"displayName": "Max Create Date",
			"name": "max_create_date",
			"description": "\nThe maximum date this record was added to the system.(MM/DD/YYYY or YYYY-MM-DD)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_create_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Provide a field to sort by. Use `-` for descending order.\n",
			"default": "-due_date",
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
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
						"Dates"
					],
					"operation": [
						"GET Reporting Dates"
					]
				}
			}
		},
];
