const s3 = require('./S3Client');
const { GetObjectCommand } = require('@aws-sdk/client-s3');
const csv = require('csv-parser');

async function fetchAndParseCSV(bucketName, key) {
  const command = new GetObjectCommand({ Bucket: bucketName, Key: key });
  const response = await s3.send(command);

  return new Promise((resolve, reject) => {
    const results = [];
    response.Body.pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', reject);
  });
}

module.exports = fetchAndParseCSV;