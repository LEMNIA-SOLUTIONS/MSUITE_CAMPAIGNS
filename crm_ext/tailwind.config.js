import frappeUIPreset from 'frappe-ui/tailwind'

// CRM's own stylesheet already has the base styles and frappe-ui's classes;
// this adds the classes the pages here use that CRM's build may not have.
export default {
  presets: [frappeUIPreset],
  content: ['./src/**/*.{vue,js,ts}'],
  corePlugins: { preflight: false },
}
