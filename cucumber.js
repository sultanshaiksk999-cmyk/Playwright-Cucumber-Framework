
module.exports = {
    default: {
        retry: 1,
        parallel: 3,

        requireModule: ['ts-node/register'],
        require: [
            'UI_AUTOMATION/support/world.ts',
            'UI_AUTOMATION/support/hooks.ts',
            'UI_AUTOMATION/step-definitions/login.steps.ts',
            'UI_AUTOMATION/step-definitions/youtube.steps.ts'
        ],
        // paths: [
        //     'UI_AUTOMATION/features/**/*.feature'
        // ],
        format: [
            'progress',
            'html:UI_AUTOMATION/reports/cucumber-report.html'
        ],
        publishQuiet: true
    }
};
