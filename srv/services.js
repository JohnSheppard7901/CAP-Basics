const cds = require('@sap/cds');

class ProcessorService extends cds.ApplicationService {
    init() {
        //req ist das Request-Objekt – darin stecken alle Daten der eingehenden Anfrage
        this.before("UPDATE", "Incidents", (req) => this.onUpdate(req));
        this.before("CREATE", "Incidents", (req) => this.changeUrgencyDueToSubject(req.data));

        return super.init();
    }

    changeUrgencyDueToSubject(data) {
        let urgent = data.title?.match(/urgent/i);
        if(urgent) data.urgency_code = 'H';
    }

    async onUpdate(req) {
        //req.subject ist automatisch der Incident der gerade geupdated werden soll, also indident mit id
        let closed = await SELECT.one(1) .from(req.subject) .where `status.code = 'C'`;
        if(closed) req.reject `Can't modify a closed incident!`;
    }
}

module.exports = { ProcessorService }