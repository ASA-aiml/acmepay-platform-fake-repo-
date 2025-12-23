function sendEmail(to, subject, body) {
  console.log(`Sending email to ${to}: ${subject}`);
}

function sendSMS(to, message) {
  console.log(`Sending SMS to ${to}: ${message}`);
}

module.exports = {
  sendEmail,
  sendSMS
};
