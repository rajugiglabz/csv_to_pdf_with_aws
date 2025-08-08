const fetchAndParseCSV = require('./fetchCsv');
const generatePDF = require('./generatePdf');
const uploadPDFToS3 = require('./uploadPdfToS3');
const path = require('path');

const BUCKET_NAME = 'nodelearningnew';
const CSV_KEY = 'currency.csv';
const OUTPUT_PDF = 'output.pdf';
const outputPDFPath = path.join(__dirname, 'output.pdf');
const pdfKey = 'reports/output.pdf';

async function main() {
  try {
    const csvData = await fetchAndParseCSV(BUCKET_NAME, CSV_KEY);
    generatePDF(csvData, OUTPUT_PDF);

     setTimeout(async () => {
      await uploadPDFToS3(outputPDFPath, BUCKET_NAME, pdfKey);
    }, 1000);

    console.log('PDF created at', OUTPUT_PDF);
  } catch (err) {
    console.error('Error:', err);
  }
}

main();