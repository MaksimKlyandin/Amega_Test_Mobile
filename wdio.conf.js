const { join } = require("path");

exports.config = {
    runner: "local",
    protocol: "http",
    hostname: "127.0.0.1",
    port: 4723,
    path: "/",
    automationProtocol: 'webdriver', 

    specs: ["./tests/**/*.js"],
    maxInstances: 1,

    capabilities: [
        {
            platformName: "Android",
            "appium:automationName": "UiAutomator2",
            "appium:deviceName": "Android Device",
            "appium:udid": "emulator-5554",
            "appium:platformVersion": "33",
            "appium:appPackage": "com.amega.fundix",
            "appium:appActivity": ".MainActivity",
            "appium:noReset": true,
            "appium:newCommandTimeout": 240
        }
    ],

    logLevel: "info",
    bail: 0,
    waitforTimeout: 20000,
    connectionRetryTimeout: 90000,
    connectionRetryCount: 1,

    framework: "mocha",
    reporters: ["spec"],

    services: [
        ['appium', {
            command: 'appium',
            logPath: './logs/appium',
            args: {
                address: '127.0.0.1',
                port: 4723,
                relaxedSecurity: true,
                basePath: '/'
            }
        }]
    ],

    mochaOpts: {
        ui: "bdd",
        timeout: 300000
    }
};