import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class FecGovApi implements ICredentialType {
        name = 'N8nDevFecGovApi';

        displayName = 'Fec Gov API';

        icon: Icon = { light: 'file:../nodes/FecGov/fec-gov.png', dark: 'file:../nodes/FecGov/fec-gov.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '/v1',
                        required: true,
                        placeholder: '/v1',
                        description: 'The base URL of your Fec Gov API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-Api-Key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
