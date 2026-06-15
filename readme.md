# Incident Management CAP Application

## Overview

This project is a full-stack SAP Cloud Application Programming Model (CAP) application developed as part of the SAP tutorial
**[Develop a Full-Stack CAP Application Following SAP BTP Developer’s Guide](https://developers.sap.com/group.cap-application-full-stack.html)**

## Getting Started

### Prerequisites

* Node.js
* npm
* SAP Business Application Studio or Visual Studio Code
* SAP CAP Development Tools

### Installation

Install all dependencies:

```bash
npm install
```

### Run the Application

Start the CAP server:

```bash
cds watch
```

The application will be available locally after startup.

## Project Structure

```text
app/        SAPUI5 / Fiori frontend
db/         Data model and persistence layer
srv/        CAP services and business logic
test/       Automated tests
```

## Learning Resource

This repository is intended for learning and educational purposes. The application demonstrates how to build a complete SAP business application using:

* SAP Cloud Application Programming Model (CAP)
* SAPUI5
* SAP Fiori Elements
* SAP Business Application Studio (BAS)
* SAP Business Technology Platform (SAP BTP)

The sample application is based on an Incident Management scenario and covers both backend and frontend development.

## Features

* Incident Management data model
* CAP service layer
* SAP Fiori Elements user interface
* Custom business logic
* Authorization concepts
* Launch page integration
* Automated testing examples

## Technologies Used

* Node.js
* SAP CAP
* CDS
* SAPUI5
* SAP Fiori Elements
* SQLite
* SAP Business Application Studio
