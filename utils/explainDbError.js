// Turns a MongoDB error into a short, safe explanation (never prints the password / connection string).
module.exports = function explainDbError(e) {
  const raw = String((e && e.message) || e || '');
  const reason = raw.replace(/mongodb(\+srv)?:\/\/[^\s'"]+/gi, 'mongodb://***');
  let hint = 'Check the MONGO_URI value in Vercel -> Settings -> Environment Variables, then Redeploy.';
  if (/not set/i.test(raw)) hint = 'Add MONGO_URI in Vercel -> Settings -> Environment Variables (all environments), then Redeploy.';
  else if (/auth|bad auth|Authentication failed/i.test(raw)) hint = 'Wrong database username or password. If the password has special characters (@ # / : ?) URL-encode them, and remove the < > brackets.';
  else if (/ENOTFOUND|querySrv|ECONNREFUSED/i.test(raw) && !/Could not connect to any servers/i.test(raw)) hint = 'The cluster address in MONGO_URI looks wrong. Copy it again from Atlas -> Connect -> Drivers.';
  else if (/Could not connect to any servers|timed out|Server selection|IP/i.test(raw)) hint = 'Atlas is blocking Vercel. In MongoDB Atlas -> Network Access -> Add IP Address -> "Allow access from anywhere" (0.0.0.0/0), wait 1-2 minutes, then retry.';
  return { reason, hint };
};
