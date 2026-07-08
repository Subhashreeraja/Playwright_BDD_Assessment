const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "Reports",
  reportPath: "Reports/html",
  reportName: "Playwright BDD Report",
  pageTitle: "Demoblaze application",
  displayDuration: false,
  metadata: {
    browser: {
      name: "chrome",
      version: "118",
    },
    device: "Subha Machine",
    platform: {
      name: "Windows",
      version: "11",
    },
  },
  customData: {
    title: "Test Info",
    data: [
      { label: "Project", value: "LMS" },
      { label: "Release", value: "1.2.3" },
      { label: "Cycle", value: "Smoke-1" },
    ],
  },
});