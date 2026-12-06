@IsTest
private class BorrowRequestControllerTest {
  private static Borrow_Request__c createTestBorrowRequest() {
    Contact borrower = new Contact(LastName = 'BorrowBuddy Test Borrower');
    insert borrower;

    Lending_Policy__c policy = new Lending_Policy__c(
      Name = 'Test Student Policy',
      Policy_Type__c = 'Student',
      Maximum_Quantity__c = 5,
      Active__c = true
    );
    insert policy;

    Borrow_Request__c request = new Borrow_Request__c(
      Request_Date__c = Date.today(),
      Required_Due_Date__c = Date.today().addDays(7),
      Borrower__c = borrower.Id,
      Lending_Policy__c = policy.Id,
      Request_Status__c = 'Draft'
    );
    insert request;

    return request;
  }

  @IsTest
  static void testGetBorrowRequest() {
    Borrow_Request__c existingRequest = createTestBorrowRequest();

    Test.startTest();
    Borrow_Request__c result = BorrowRequestController.getBorrowRequest(
      existingRequest.Id
    );
    Test.stopTest();

    System.assertNotEquals(null, result);
    System.assertEquals(existingRequest.Id, result.Id);
    System.assertNotEquals(null, result.Name);
    System.assertEquals('Submitted', result.Request_Status__c);
    System.assertEquals(Date.today().addDays(7), result.Required_Due_Date__c);
  }

  @IsTest
  static void testGetBorrowRequestWhenRecordIsMissing() {
    Boolean exceptionThrown = false;

    Test.startTest();
    try {
      BorrowRequestController.getBorrowRequest(null);
    } catch (QueryException exceptionRecord) {
      exceptionThrown = true;
    }
    Test.stopTest();

    System.assert(
      exceptionThrown,
      'A QueryException should occur when the request does not exist.'
    );
  }
}
