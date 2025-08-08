const fs = require('fs');
const { Upload } = require('@aws-sdk/lib-storage');
const s3 = require('./S3Client');

async function uploadPDFToS3(filePath, bucketName, key) {
  const fileStream = fs.createReadStream(filePath);

  const upload = new Upload({
    client: s3,
    params: {
      Bucket: bucketName,
      Key: key,
      Body: fileStream,
      ContentType: 'application/pdf',
    },
  });

  await upload.done();
  console.log(`PDF uploaded to s3://${bucketName}/${key} using multipart`);
}

module.exports = uploadPDFToS3;