const { S3Client, GetObjectCommand } = require('@aws-sdk/client-s3');
const { fromIni } = require('@aws-sdk/credential-provider-ini');
require("dotenv").config();

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: fromIni({ profile: 'root-temp-profile' }) 
});

module.exports = s3;