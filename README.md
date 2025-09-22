# Fundix Mobile Tests

Automated tests for the Fundix mobile application using Appium and WebdriverIO.

## Project Description

This project contains automated tests for the Fundix Android application. The tests verify core application functionalities, including:
- Authentication
- Application navigation
- Interaction with the market and trading instruments

## Requirements

- Node.js (latest stable version recommended)
- Java JDK 8 or higher
- Android SDK
- Appium Server
- Android device or emulator

## Installation

1. Clone the repository:
```bash
git clone https://github.com/MaksimKlyandin/Amega_Test_Mobile.git  
cd Amega_Test_Mobile
```

2. Install dependencies:
```bash
npm install
```

## Configuration

1. Ensure Appium is installed and configured:
```bash
npm install -g appium
```

2. Install the UiAutomator2 driver:
```bash
appium driver install uiautomator2
```

3. Configure device parameters in the `wdio.conf.js` file:
```javascript
capabilities: [
    {
        platformName: "Android",
        "appium:automationName": "UiAutomator2",
        "appium:deviceName": "Android Device",
        "appium:udid": "emulator-5554", // Change to your device's ID
        "appium:platformVersion": "33", // Change to your device's Android version
        "appium:appPackage": "com.amega.fundix",
        "appium:appActivity": ".MainActivity",
        "appium:noReset": true,
        "appium:newCommandTimeout": 240
    }
]
```

## Running Tests

To run all tests, execute:
```bash
npm run wdio
```

## Project Structure

- `tests/` - test scenarios
- `wdio.conf.js` - WebdriverIO configuration