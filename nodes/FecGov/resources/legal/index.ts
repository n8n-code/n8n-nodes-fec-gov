import type { INodeProperties } from 'n8n-workflow';

export const legalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					]
				}
			},
			"options": [
				{
					"name": "GET Legal Search",
					"value": "GET Legal Search",
					"action": "GET Legal Search",
					"description": "\nSearch legal documents by document type, or across all document types using keywords, parameter values and ranges.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/legal/search/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /legal/search/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Hits Returned",
			"name": "hits_returned",
			"description": "\nNumber of results to return (max 10)\n",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "hits_returned",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Report Year",
			"name": "af_report_year",
			"description": "\nAdmin fine report year\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_report_year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Max Open Date",
			"name": "case_max_open_date",
			"description": "\nThe latest date opened of case\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_max_open_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Max Issue Date",
			"name": "ao_max_issue_date",
			"description": "\nLatest issue date of advisory opinion\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_max_issue_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Statutory Citation",
			"name": "case_statutory_citation",
			"description": "\nStatutory citations\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_statutory_citation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Respondents",
			"name": "case_respondents",
			"description": "\nCases respondents\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_respondents",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "\nText to search legal documents for\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Min Issue Date",
			"name": "ao_min_issue_date",
			"description": "\nEarliest issue date of advisory opinion\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_min_issue_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Max Fd Date",
			"name": "af_max_fd_date",
			"description": "\nThe latest Final Determination date\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_max_fd_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "From Hit",
			"name": "from_hit",
			"description": "\nGet results starting from this index\n",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "from_hit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Fd Fine Amount",
			"name": "af_fd_fine_amount",
			"description": "\nFinal Determination fine amount\n",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_fd_fine_amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "Legal Document type to refine search by\n    - statutes\n    - regulations\n    - advisory_opinions\n    - murs\n    - admin_fines\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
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
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Name",
			"name": "af_name",
			"description": "\nAdmin fine committee name\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Requestor Type",
			"name": "ao_requestor_type",
			"description": "\nCode of the advisory opinion requestor type.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_requestor_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Statutory Citation",
			"name": "ao_statutory_citation",
			"description": "\nStatutory citations\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_statutory_citation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Entity Name",
			"name": "ao_entity_name",
			"description": "\nName of commenter or representative\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_entity_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Mur Type",
			"name": "mur_type",
			"description": "\nType of MUR : current or archived\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mur_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Regulatory Citation",
			"name": "ao_regulatory_citation",
			"description": "\nRegulatory citations\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_regulatory_citation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Committee ID",
			"name": "af_committee_id",
			"description": "\nAdmin fine committee ID\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_committee_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Requestor",
			"name": "ao_requestor",
			"description": "\nThe requestor of the advisory opinion\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_requestor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Citation Require All",
			"name": "case_citation_require_all",
			"description": "\nRequire all citations to be in document (default behavior is any)\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_citation_require_all",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Min Fd Date",
			"name": "af_min_fd_date",
			"description": "\nThe earliest Final Determination date\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_min_fd_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Is Pending",
			"name": "ao_is_pending",
			"description": "\nAO is pending\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_is_pending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Rtb Fine Amount",
			"name": "af_rtb_fine_amount",
			"description": "\nReason to Believe fine amount\n",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_rtb_fine_amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Election Cycles",
			"name": "case_election_cycles",
			"description": "\nCases election cycles\n",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_election_cycles",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Category",
			"name": "ao_category",
			"description": "\nCategory of the document\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Citation Require All",
			"name": "ao_citation_require_all",
			"description": "\nRequire all citations to be in document (default behavior is any)\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_citation_require_all",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Dispositions",
			"name": "case_dispositions",
			"description": "\nCases dispositions\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_dispositions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Max Rtb Date",
			"name": "af_max_rtb_date",
			"description": "\nThe latest Reason to Believe date\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_max_rtb_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Min Open Date",
			"name": "case_min_open_date",
			"description": "\nThe earliest date opened of case\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_min_open_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Max Close Date",
			"name": "case_max_close_date",
			"description": "\nThe latest date closed of case\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_max_close_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Min Request Date",
			"name": "ao_min_request_date",
			"description": "\nEarliest request date of advisory opinion\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_min_request_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Status",
			"name": "ao_status",
			"description": "\nStatus of AO (pending, withdrawn, or final)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Doc Category ID",
			"name": "case_doc_category_id",
			"description": "Select one or more case_doc_category_id to filter by corresponding CASE_DOCUMENT_CATEGORY:\n        - 1 - Conciliation Agreements\n        - 2 - Complaint, Responses, Designation of Counsel and Extensions of Timee\n        - 3 - General Counsel Reports, Briefs, Notifications and Responses\n        - 4 - Certifications\n        - 5 - Civil Penalties, Disgorgements and Other Payments\n        - 6 - Statements of Reasons \n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_doc_category_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Af Min Rtb Date",
			"name": "af_min_rtb_date",
			"description": "\nThe earliest Reason to Believe date\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "af_min_rtb_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Name",
			"name": "ao_name",
			"description": "\nForce advisory opinion name\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Regulatory Citation",
			"name": "case_regulatory_citation",
			"description": "\nRegulatory citations\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_regulatory_citation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao No",
			"name": "ao_no",
			"description": "\nForce advisory opinion number\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_no",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case Min Close Date",
			"name": "case_min_close_date",
			"description": "\nThe earliest date closed of case\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_min_close_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "\nProvide a field to sort by. Use `-` for descending order. ex: `-case_no`\n",
			"default": "",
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
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Ao Max Request Date",
			"name": "ao_max_request_date",
			"description": "\nLatest request date of advisory opinion\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ao_max_request_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
		{
			"displayName": "Case No",
			"name": "case_no",
			"description": "\nEnforcement matter case number\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "case_no",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Legal"
					],
					"operation": [
						"GET Legal Search"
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
						"Legal"
					],
					"operation": [
						"GET Legal Search"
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
						"Legal"
					],
					"operation": [
						"GET Legal Search"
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
						"Legal"
					],
					"operation": [
						"GET Legal Search"
					]
				}
			}
		},
];
