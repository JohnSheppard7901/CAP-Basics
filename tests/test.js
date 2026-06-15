const cds = require("@sap/cds/lib");
const { SELECT } = require("@sap/cds/lib/ql/cds-ql");
const { default: axios } = require("axios");
const { GET, POST, PUT, DELETE, PATCH, expect } = cds.test(__dirname + '../../');

axios.defaults.auth = {username: 'teyla'}

jest.setTimeout(11111);

describe('Test the GET endpoints', () => {

    it('Should check Processor Service', async () => {
        const processorService = await cds.connect.to('ProcessorService');
        const { Incidents } = processorService.entities;
        expect(await SELECT.from(Incidents)).to.have.length(4);
    });

    it('Should check Customers', async () => {
        const processorService = await cds.connect.to('ProcessorService');
        const { Customers } = processorService.entities;
        expect(await SELECT.from(Customers)).to.have.length(3);
    });

    it('Should sent GET request and receive an object', async () => {
        const { data } = await GET(`/odata/v4/processor/Customers?$select=firstName&$expand=incidents`, { auth: { username: 'teyla', password: '1234' } });
        expect(data).to.be.an('object');
    });

});

describe('Draft Choreography APIs', () => {
    let draftId, incidentId;

    it('Create an incident', async () => {
        const incident = await POST(
            `/odata/v4/processor/Incidents`, 
            {            
                title: 'Urgent attention required !',
                status_code: 'N'
            },
            {auth: { username: 'teyla', password: '1234' }}
        );

        //POST-Result: { status, statusText, data }

        draftId = incident.data.ID;

        expect(draftId).to.be.a('string');
        expect(incident.status).to.equal(201);
        expect(incident.statusText).to.equal('Created');
    });

    it('Activate the draft & check Urgency code as H using custom logic', async () => {
        const response = await POST(
            `/odata/v4/processor/Incidents(ID=${draftId},IsActiveEntity=false)/ProcessorService.draftActivate`,
            {},
            {auth: { username: 'teyla', password: '1234' }}
        )
        expect(response.status).to.eql(201)
        expect(response.data.urgency_code).to.eql('H')
    })

})