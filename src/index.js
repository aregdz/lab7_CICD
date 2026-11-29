'use strict';
const _ = require('lodash');

function uniqueNames(names) {
  return _.uniq(names);
}

module.exports = { uniqueNames };
