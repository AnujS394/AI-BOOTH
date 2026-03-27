// Export utility functions for downloading data in various formats

/**
 * Download CSV file
 */
export const downloadCSV = (data: any[], filename: string) => {
  if (!data || data.length === 0) {
    return;
  }

  // Get headers from first object
  const headers = Object.keys(data[0]);
  
  // Create CSV content
  let csvContent = headers.join(',') + '\n';
  
  data.forEach(row => {
    const values = headers.map(header => {
      const value = row[header];
      // Escape quotes and wrap in quotes if contains comma or quotes
      if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
        return `"${value.replace(/"/g, '""')}"`;
      }
      return value;
    });
    csvContent += values.join(',') + '\n';
  });

  // Create and download blob
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadFile(blob, `${filename}.csv`);
};

/**
 * Download JSON file
 */
export const downloadJSON = (data: any, filename: string) => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  downloadFile(blob, `${filename}.json`);
};

/**
 * Download as text/plain
 */
export const downloadText = (content: string, filename: string) => {
  const blob = new Blob([content], { type: 'text/plain' });
  downloadFile(blob, `${filename}.txt`);
};

/**
 * Download HTML file (can be opened in browser)
 */
export const downloadHTML = (htmlContent: string, filename: string) => {
  const blob = new Blob([htmlContent], { type: 'text/html' });
  downloadFile(blob, `${filename}.html`);
};

/**
 * Generic file download helper
 */
const downloadFile = (blob: Blob, filename: string) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};

/**
 * Export array of objects as CSV file
 */
export const exportTableAsCSV = (data: any[], filename: string) => {
  downloadCSV(data, filename);
};

/**
 * Export data as a formatted HTML table
 */
export const exportTableAsHTML = (
  data: any[],
  tableName: string,
  filename: string
) => {
  if (!data || data.length === 0) {
    return;
  }

  const headers = Object.keys(data[0]);
  
  let html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${tableName}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; }
    h1 { color: #333; }
    table { border-collapse: collapse; width: 100%; margin-top: 20px; }
    th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
    th { background-color: #4CAF50; color: white; }
    tr:nth-child(even) { background-color: #f2f2f2; }
    tr:hover { background-color: #ddd; }
    .timestamp { color: #666; font-size: 12px; margin-top: 20px; }
  </style>
</head>
<body>
  <h1>${tableName}</h1>
  <table>
    <thead>
      <tr>
        ${headers.map(h => `<th>${h}</th>`).join('')}
      </tr>
    </thead>
    <tbody>
      ${data.map(row => `
        <tr>
          ${headers.map(h => `<td>${row[h] ?? ''}</td>`).join('')}
        </tr>
      `).join('')}
    </tbody>
  </table>
  <div class="timestamp">
    <p>Generated on: ${new Date().toLocaleString()}</p>
    <p>Total records: ${data.length}</p>
  </div>
</body>
</html>
  `;

  downloadHTML(html, filename);
};

/**
 * Create a zip-like multi-file export (as separate files)
 */
export const exportMultipleFormats = (
  data: any[],
  baseFilename: string
) => {
  // Export as CSV
  downloadCSV(data, `${baseFilename}_data`);
  
  // Export as JSON
  downloadJSON(data, `${baseFilename}_data`);
  
  // Note: In production, you might want to use a zip library like 'jszip' to create actual zip files
  // For now, we're exporting individual files
};
