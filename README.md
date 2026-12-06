# BorrowBuddy

## Smart Equipment Lending & Return Management System

![Salesforce](https://img.shields.io/badge/Platform-Salesforce-blue)
![Technology](https://img.shields.io/badge/Technology-Apex%20%7C%20LWC-orange)
![Status](https://img.shields.io/badge/Project-Completed%20Core%20Features-success)

---

## 1. Project Overview

**BorrowBuddy – Smart Equipment Lending & Return Management System** is a Salesforce-based application designed to simplify and organize equipment lending within an organization.

The system provides a centralized platform where borrowing requests can be created, reviewed, approved, and monitored. It helps manage the lending process by maintaining request information, tracking request statuses, supporting approval workflows, and providing reports and dashboards for better visibility.

BorrowBuddy demonstrates how Salesforce CRM can be customized using standard platform features and programmatic development to support an organized equipment lending workflow.

## 2. Problem Statement

Organizations often manage equipment lending through manual records, spreadsheets, or informal communication. These methods can make it difficult to maintain accurate borrowing records, track request approvals, monitor due dates, and identify overdue equipment.

The absence of a centralized system may lead to limited visibility, inconsistent record management, and delays in the approval process.

BorrowBuddy addresses these challenges by providing a centralized Salesforce solution for managing borrowing requests, maintaining structured records, automating approval workflows, and monitoring lending activity through reports and dashboards.

## 3. Project Objectives

The main objectives of BorrowBuddy are:

- To maintain borrowing requests in a centralized Salesforce application.
- To organize borrower, department, and lending policy information.
- To support a structured manager approval process.
- To track borrowing request statuses.
- To apply Salesforce security features for controlled data access.
- To display request information through a custom Lightning Web Component.
- To provide reports and dashboards for monitoring lending activity.
- To demonstrate Salesforce development, automation, and testing capabilities.

## 4. Technologies Used

| Technology                      | Purpose                             |
| ------------------------------- | ----------------------------------- |
| Salesforce CRM                  | Application platform                |
| Salesforce Lightning Experience | User interface                      |
| Apex                            | Server-side business logic          |
| SOQL                            | Salesforce data retrieval           |
| Lightning Web Components        | Custom user interface components    |
| Salesforce Approval Process     | Request approval automation         |
| Salesforce Reports              | Data analysis and reporting         |
| Salesforce Dashboards           | Visual representation of reports    |
| Salesforce CLI                  | Metadata deployment and development |
| Visual Studio Code              | Development environment             |
| Jest                            | Lightning Web Component testing     |

## 5. Main Features

### 5.1 Borrow Request Management

The application uses a custom Borrow Request object to maintain borrowing request information.

Users can work with request details such as borrower, department, purpose, request date, and required due date.

### 5.2 Approval Workflow

BorrowBuddy includes a manager approval process for submitted borrowing requests.

The approval process supports request review and updates the request status according to the configured approval actions.

### 5.3 Request Status Tracking

Borrow requests use status values to represent their progress through the lending workflow.

Configured statuses include:

- Draft
- Submitted
- Pending Approval
- Approved
- Rejected
- Issued
- Partially Returned
- Returned
- Overdue
- Cancelled

### 5.4 Custom Request Summary Component

A Lightning Web Component displays important borrowing request information directly on the Borrow Request record page.

The component provides a convenient summary of the request number, current status, and required due date.

### 5.5 Security and Access Control

BorrowBuddy uses Salesforce security features to manage access to borrowing records and fields.

The application includes a lending-user permission set and Private internal sharing configuration for the Borrow Request object.

### 5.6 Reports and Executive Dashboard

The application includes reports for analyzing borrowing activity and an executive dashboard that presents report data visually.

The dashboard helps users understand request status distribution, overdue requests, and department-wise borrowing activity.

## 6. Salesforce Data Model

### Custom Object

**Object Label:** Borrow Request
**API Name:** `Borrow_Request__c`

The custom object stores borrowing request information.

### Important Fields

| Field                 | Description                                                |
| --------------------- | ---------------------------------------------------------- |
| Request Number        | Unique identifier for a borrowing request                  |
| Request Status        | Current status of the request                              |
| Approval Status       | Approval-related information                               |
| Request Date          | Date the request was created                               |
| Required Due Date     | Expected due date                                          |
| Purpose               | Reason for borrowing equipment                             |
| Borrower              | Lookup relationship to Contact                             |
| Department            | Lookup relationship to Account                             |
| Lending Policy        | Relationship to the Lending Policy object                  |
| Policy Limit Exceeded | Indicates whether the configured policy limit is exceeded  |
| Days Overdue          | Tracks overdue duration through the configured field logic |

The data model uses Salesforce relationships to connect borrowing requests with relevant borrower, department, and lending policy records.

## 7. Salesforce Components

| Component               | Name                              |
| ----------------------- | --------------------------------- |
| Custom Object           | `Borrow_Request__c`               |
| Apex Controller         | `BorrowRequestController`         |
| Apex Test Class         | `BorrowRequestControllerTest`     |
| Lightning Web Component | `borrowRequestSummary`            |
| Approval Process        | Borrow Request Manager Approval   |
| Permission Set          | BorrowBuddy Lending User          |
| Dashboard               | BorrowBuddy – Executive Dashboard |

## 8. Apex Development

The project includes an Apex controller named `BorrowRequestController`.

The controller retrieves borrowing request details from Salesforce and provides the data required by the Lightning Web Component.

The controller uses SOQL to query the Borrow Request record and applies the configured sharing and user-access behavior.

An Apex test class is included to verify the controller functionality.

## 9. Lightning Web Component

### Component Name

`borrowRequestSummary`

### Purpose

The component displays a summary of the selected Borrow Request record.

### Information Displayed

- Request Number
- Request Status
- Required Due Date

### Component Features

- Retrieves record information through Apex.
- Uses the current Salesforce record ID.
- Displays a loading indicator while data is being retrieved.
- Handles errors during data retrieval.
- Uses status-based styling to improve readability.

The component is exposed for use on Borrow Request Lightning Record Pages.

## 10. Approval Process

### Approval Process Name

**Borrow Request Manager Approval**

The approval process is designed to review submitted borrowing requests.

The configured workflow includes:

- Submission of a borrowing request for approval.
- Assignment to the designated approver.
- Approval or rejection decision.
- Configured approval and rejection actions.
- Request status updates based on the approval outcome.

The approval workflow was demonstrated successfully using a Borrow Request record.

## 11. Security Configuration

BorrowBuddy uses Salesforce's built-in security mechanisms.

### Permission Set

**BorrowBuddy Lending User**

The permission set provides the configured permissions required for lending-user activities.

### Security Features

- Object-level permissions
- Field-Level Security
- Permission Set assignment
- Organization-Wide Defaults
- Record-level sharing configuration

The Borrow Request object is configured with **Private internal sharing** to prevent automatic access to every borrowing request.

Actual record visibility is also affected by the user's profile permissions, role hierarchy, sharing rules, and other Salesforce access mechanisms.

## 12. Reports and Dashboard

### Reports

The project includes the following reports:

1. **BorrowBuddy – Borrow Requests by Status**
   - Groups borrowing requests by their current status.
   - Helps monitor request progress.

2. **BorrowBuddy – Overdue Requests**
   - Displays requests whose status is Overdue.
   - Helps identify borrowing requests requiring attention.
   - May return zero records when no requests are currently overdue.

3. **BorrowBuddy – Requests by Department**
   - Groups borrowing requests by department.
   - Helps analyze department-wise borrowing activity.

### Executive Dashboard

**Dashboard Name:** BorrowBuddy – Executive Dashboard

The dashboard includes report-based components:

- Borrow Requests by Status chart
- Overdue Borrow Requests table
- Requests by Department chart

The dashboard provides a visual overview of borrowing activity using Salesforce report data.

## 13. Testing and Verification

Testing was performed to verify the implemented application functionality.

### Apex Testing

- Apex controller test class created.
- Controller functionality tested.
- Apex code coverage previously verified at 100%.

### Lightning Web Component Testing

Jest tests were implemented for the `borrowRequestSummary` component.

The tests verify:

- Request information rendering.
- Approved status display.
- Rejected status display.
- Error handling.

**Previously verified Jest result:**

- Test Suites: 1 passed
- Tests: 4 passed
- Tests Failed: 0

### Manual Verification

The following functionality was manually verified:

- Borrow Request record creation.
- Manager approval workflow.
- Approved request status.
- Lightning Web Component display.
- Permission Set configuration.
- Private sharing configuration.
- Reports and dashboard components.

## 14. Project Structure

The Salesforce DX project follows a source-driven development structure.

```text
BorrowBuddySalesforce/
│
├── force-app/
│   └── main/
│       └── default/
│           ├── classes/
│           │   ├── BorrowRequestController.cls
│           │   └── BorrowRequestControllerTest.cls
│           │
│           ├── lwc/
│           │   └── borrowRequestSummary/
│           │       ├── borrowRequestSummary.html
│           │       ├── borrowRequestSummary.js
│           │       ├── borrowRequestSummary.css
│           │       ├── borrowRequestSummary.js-meta.xml
│           │       └── __tests__/
│           │
│           └── objects/
│
├── config/
├── scripts/
├── sfdx-project.json
├── README.md
└── .gitignore
```

Additional metadata and folders may be present depending on the Salesforce components created in the project.

## 15. Prerequisites

Before working with the project, ensure that the following tools are available:

- Salesforce CLI
- Visual Studio Code
- Salesforce Extension Pack for VS Code
- A Salesforce Developer Edition or other suitable development org

### Salesforce CLI

Download Salesforce CLI:

https://developer.salesforce.com/tools/salesforcecli

### Salesforce VS Code Extensions

Installation guide:

https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/install.html

### Salesforce Developer Edition

Sign up for a development org:

https://developer.salesforce.com/signup

## 16. Development Setup

### Step 1: Open the Project

Open the `BorrowBuddySalesforce` folder in Visual Studio Code.

### Step 2: Authorize a Salesforce Org

```powershell
sf org login web
```

### Step 3: Open the Authorized Org

```powershell
sf org open
```

### Step 4: Deploy Metadata

```powershell
sf project deploy start --target-org BorrowBuddyOrg
```

### Step 5: Run Apex Tests

```powershell
sf apex run test --target-org BorrowBuddyOrg --test-level RunLocalTests --wait 10
```

### Step 6: Run Lightning Web Component Tests

```powershell
sf force lightning lwc test run
```

## 17. Common Salesforce CLI Commands

| Command                     | Purpose                           |
| --------------------------- | --------------------------------- |
| `sf org login web`          | Authorize a Salesforce org        |
| `sf org open`               | Open the authorized org           |
| `sf org list`               | View connected Salesforce orgs    |
| `sf project deploy start`   | Deploy metadata to an org         |
| `sf project retrieve start` | Retrieve metadata from an org     |
| `sf apex run test`          | Execute Apex tests                |
| `sf data`                   | Work with Salesforce data         |
| `sf alias`                  | Manage org aliases                |
| `sf config`                 | Configure Salesforce CLI settings |

## 18. Project Outcomes

BorrowBuddy demonstrates the practical application of Salesforce development concepts, including:

- Custom object and field creation
- Salesforce data relationships
- Apex and SOQL development
- Lightning Web Component development
- Approval process automation
- Salesforce security configuration
- Permission Set management
- Reports and dashboards
- Apex and Jest testing
- Metadata deployment using Salesforce CLI

The project provides an organized approach to equipment borrowing request management and demonstrates how Salesforce can be customized to support business workflows.

## 19. Conclusion

BorrowBuddy – Smart Equipment Lending & Return Management System demonstrates how Salesforce CRM can be used to develop a structured equipment lending application.

By combining custom objects, approval automation, Apex, Lightning Web Components, security configuration, reports, and dashboards, the project provides a centralized solution for managing borrowing requests and monitoring lending activity.

The project also demonstrates practical Salesforce development skills using Visual Studio Code, Salesforce CLI, Apex testing, and Lightning Web Component testing.

## 20. Additional Resources

- [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/)
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/)
- [Salesforce CLI Installation Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Salesforce VS Code Extensions](https://developer.salesforce.com/tools/vscode/)
- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide)
- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/)
- [Salesforce Approval Processes](https://help.salesforce.com/s/articleView?id=sf.approvals.htm&type=5)

---

**Project:** BorrowBuddy – Smart Equipment Lending & Return Management System
**Platform:** Salesforce CRM
**Development Environment:** Visual Studio Code
**Project Type:** Salesforce Mini Project
