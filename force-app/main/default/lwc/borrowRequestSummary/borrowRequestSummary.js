
import { LightningElement, api, wire } from 'lwc';

import getBorrowRequest from '@salesforce/apex/BorrowRequestController.getBorrowRequest';

export default class BorrowRequestSummary extends LightningElement {
    @api recordId;

    request;
    error;
    isLoading = true;

    @wire(getBorrowRequest, { requestId: '$recordId' })
    wiredBorrowRequest({ data, error }) {
        this.isLoading = false;

        if (data) {
            this.request = data;
            this.error = undefined;
        } else if (error) {
            this.request = undefined;
            this.error = error;
            console.error(error);
        }
    }

    get requestStatusClass() {
        const status = this.request?.Request_Status__c;

        switch (status) {
            case 'Approved':
                return 'status-badge status-approved';

            case 'Rejected':
                return 'status-badge status-rejected';

            case 'Submitted':
            case 'Pending':
            case 'Pending Approval':
                return 'status-badge status-pending';

            case 'Issued':
                return 'status-badge status-issued';

            case 'Returned':
                return 'status-badge status-returned';

            case 'Overdue':
                return 'status-badge status-overdue';

            case 'Cancelled':
                return 'status-badge status-cancelled';

            default:
                return 'status-badge status-default';
        }
    }
}
