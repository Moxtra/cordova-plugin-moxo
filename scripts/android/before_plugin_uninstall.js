var helper = require('./helper');

module.exports = function(context) {

    // Remove the CordovaLib modifications added by plugin versions <= 10.12.1.
    helper.restoreCordovaBuildGradle();
};
