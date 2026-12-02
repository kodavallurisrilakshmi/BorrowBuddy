
const { createElement } = require('lwc');
import BorrowRequestSummary from 'c/borrowRequestSummary';
import getBorrowRequest from '@salesforce/apex/BorrowRequestController.getBorrowRequest';

// Mock the Apex wire adapter
jest.mock(
    '@salesforce/apex/BorrowRequestController.getBorrowRequest',
    () => {
        const {
            createApexTestWireAdapter
        } = require('@salesforce/sfdx-lwc-jest');

        return {
            default: createApexTestWireAdapter(jest.fn())
        };
    },
    { virtual: true }
);

const flushPromises = () => Promise.resolve();

describe('c-borrow-request-summary', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }

        jest.clearAllMocks();
    });

    function createComponent() {
        const element = createElement('c-borrow-request-summary', {
            is: BorrowRequestSummary
        });

        element.recordId = 'a09fj00000fvBaDAAU';

        document.body.appendChild(element);

        return element;
    }

    it('displays Borrow Request details when Apex returns data', async () => {
        const element = createComponent();

        getBorrowRequest.emit({
            Id: 'a09fj00000fvBaDAAU',
            Name: 'BR-0004',
            Request_Status__c: 'Approved',
            Required_Due_Date__c: '2026-12-01'
        });

        await flushPromises();

        const requestNumber = element.shadowRoot.querySelector(
            '.detail-row'
        );

        expect(requestNumber.textContent).toContain('BR-0004');

        expect(element.shadowRoot.textContent).toContain('Approved');

        const dateElement = element.shadowRoot.querySelector(
            'lightning-formatted-date-time'
        );

        expect(dateElement.value).toBe('2026-12-01');
    });

    it('applies the green badge class for Approved status', async () => {
        const element = createComponent();

        getBorrowRequest.emit({
            Id: 'a09fj00000fvBaDAAU',
            Name: 'BR-0004',
            Request_Status__c: 'Approved',
            Required_Due_Date__c: '2026-12-01'
        });

        await flushPromises();

        const badge = element.shadowRoot.querySelector(
            '.status-badge'
        );

        expect(badge).not.toBeNull();
        expect(badge.classList).toContain('status-approved');
    });

    it('applies the red badge class for Rejected status', async () => {
        const element = createComponent();

        getBorrowRequest.emit({
            Id: 'a09fj00000fvBaDAAU',
            Name: 'BR-0004',
            Request_Status__c: 'Rejected',
            Required_Due_Date__c: '2026-12-01'
        });

        await flushPromises();

        const badge = element.shadowRoot.querySelector(
            '.status-badge'
        );

        expect(badge.classList).toContain('status-rejected');
    });

    it('displays an error message when Apex returns an error', async () => {
        const element = createComponent();

        getBorrowRequest.error();

        await flushPromises();

        expect(element.shadowRoot.textContent).toContain(
            'Unable to load Borrow Request details.'
        );
    });
});
