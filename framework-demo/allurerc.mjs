import { defineConfig } from 'allure';

// How the report looks: a name, and the test list and details side by side
export default defineConfig({
  name: 'Vibium Demo Shop',
  plugins: {
    awesome: { options: { reportName: 'Vibium Demo Shop', layout: 'split' } },
  },
});
