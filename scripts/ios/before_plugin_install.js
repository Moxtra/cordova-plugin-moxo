const { execFileSync } = require('child_process');

const SPEC_REPO = 'moxtra-specs';

// The MEPSDK podspec is fetched from a raw URL, so the moxtra-specs CocoaPods
// repo is only relevant to projects that already have it configured. Refresh it
// when present, and stay quiet otherwise - a missing repo is not an error.
module.exports = function (ctx) {
    const project = `${ctx.opts.projectRoot}/platforms/ios`;

    let repos = '';
    try {
        repos = execFileSync('pod', ['repo', 'list'], { encoding: 'utf-8' });
    } catch (e) {
        console.log(`Skipping 'pod repo update': CocoaPods is not available (${e.message.trim()}).`);
        return;
    }

    if (!new RegExp(`^${SPEC_REPO}$`, 'm').test(repos)) {
        return;
    }

    console.log(`Running 'pod repo update ${SPEC_REPO}' for cordova-plugin-moxo, this may take a while...`);
    try {
        console.log(execFileSync('pod', ['repo', 'update', SPEC_REPO], { encoding: 'utf-8' }));
    } catch (e) {
        console.log(`'pod repo update' failed because of:\n${e}\nPlease run 'pod install --repo-update' in ${project} manually later.`);
    }
};
