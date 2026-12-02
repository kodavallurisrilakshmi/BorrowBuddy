public with sharing class BorrowRequestController {

    @AuraEnabled(cacheable=true)
    public static Borrow_Request__c getBorrowRequest(Id requestId) {

        Borrow_Request__c request = [
            SELECT Id,
                   Name,
                   Request_Status__c,
                   Required_Due_Date__c
            FROM Borrow_Request__c
            WHERE Id = :requestId
            WITH USER_MODE
            LIMIT 1
        ];

        return request;
    }
}