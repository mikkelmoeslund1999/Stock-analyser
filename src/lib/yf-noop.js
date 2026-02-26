// Noop replacement for yahoo-finance2's fetchDevel module
// This module tries to import test fixtures which don't exist in production
module.exports = function fetchDevel() {
  return undefined;
};
module.exports.default = module.exports;
