module.exports = {
    default: {
        requireModule: [
            "ts-node/register"
        ],

        require: [
            "src/test/steps/**/*.ts",
            "src/test/hooks/**/*.ts"
        ],

        paths: [
            "src/test/features/**/*.feature"
        ],

        formatOptions: {
            snippetInterface: "async-await"
        },

        format: [
            "progress",
            "html:Reports/cucumber-report.html",
            "json:Reports/cucumber-report.json"
           
        ],

        publishQuiet: true,
        dryRun: false,
        timeout: 60000
    }
};