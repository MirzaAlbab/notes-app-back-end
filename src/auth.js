const { timingSafeEqual } = require('node:crypto');

const authenticate = (request, h) => {
  const secret = process.env.API_TOKEN;
  const header = request.headers.authorization;
  if (secret && header && header.startsWith('Bearer ')) {
    const expected = Buffer.from(secret);
    const supplied = Buffer.from(header.slice(7));
    if (expected.length === supplied.length && timingSafeEqual(expected, supplied)) return h.continue;
  }
  return h.response({ status: 'fail', message: 'Unauthorized' }).code(401).takeover();
};
module.exports = authenticate;
