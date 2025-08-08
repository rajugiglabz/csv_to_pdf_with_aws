const PDFDocument = require('pdfkit');
const fs = require('fs');

function generatePDF(data, outputPath) {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(outputPath));

  doc.fontSize(18).text('CSV Data Report', { align: 'center' }).moveDown();

  const headers = Object.keys(data[0] || {});
  doc.fontSize(12).text(headers.join(' | ')).moveDown(0.5);

  data.forEach(row => {
    const line = headers.map(h => row[h]).join(' | ');
    doc.text(line);
  });

  doc.end();
}

module.exports = generatePDF;