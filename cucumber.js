export default {
  paths: ["test/features/**/*.feature"],
  import: ["test/step_definitions/**/*.js"],
  format: ["summary", "html:reports/cucumber-report.html"],
};
