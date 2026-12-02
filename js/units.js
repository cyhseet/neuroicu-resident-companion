// Dynamic SI (default) <-> US unit formatting helper
// Syntax inside clinical text: {{SI_VALUE|US_VALUE}}
// Example: "Glucose < {{3.3 mmol/L|60 mg/dL}}"
window.NICU_UNITS = (function () {
  function fmt(text, system = 'SI') {
    if (text === null || text === undefined) return '';
    const str = String(text);
    return str.replace(/\{\{([^|{}]+)\|([^{}]+)\}\}/g, (_, si, us) => (system === 'US' ? us : si));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderText(text, system = 'SI') {
    return escapeHtml(fmt(text, system));
  }

  return { fmt, escapeHtml, renderText };
})();
