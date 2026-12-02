@isTest(seeAllData=true)
private class BorrowRequestControllerTest {

    @isTest
    static void testGetBorrowRequest() {

        Borrow_Request__c existingRequest = [
            SELECT Id, Name
            FROM Borrow_Request__c
            WHERE Name = 'BR-0004'
            LIMIT 1
        ];

        Test.startTest();

        Borrow_Request__c result =
            BorrowRequestController.getBorrowRequest(
                existingRequest.Id
            );

        Test.stopTest();

        System.assertNotEquals(null, result);
        System.assertEquals(existingRequest.Id, result.Id);
        System.assertEquals('BR-0004', result.Name);
    }
}