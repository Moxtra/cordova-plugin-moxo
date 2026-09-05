var fs = require("fs");
var path = require("path");

function writeFile(file, contents) {
  fs.writeFileSync(file, contents);
}

function readFile(file) {
  return fs.readFileSync(file, "utf-8");
}

function fileExists(file) {
  return fs.existsSync(file);
}

function getCordovaBuildGradle() {
  return path.join("platforms", "android", "CordovaLib", "build.gradle");
}

module.exports = {

  // Plugin versions up to 10.12.1 injected "com.android.support:support-fragment"
  // into CordovaLib to make CordovaActivity a FragmentActivity. Since
  // cordova-android 13, CordovaActivity already extends AppCompatActivity, so the
  // injection is both unnecessary and a legacy support-library dependency in an
  // AndroidX build. Nothing injects it any more, but uninstall still cleans up
  // projects that were prepared by an older plugin version.
  restoreCordovaBuildGradle: function() {
    var filePath = getCordovaBuildGradle();
    if (!fileExists(filePath)) {
      return;
    }

    var gradlefile = readFile(filePath);

    // Drop a whole dependencies block if it only ever held our injected line.
    gradlefile = gradlefile.replace(
      /\n*dependencies\s*\{\s*implementation\s+"com\.android\.support:support-fragment:[^"]*"\s*\/\/Added by Moxtra\s*\}\n?/g,
      "\n"
    );

    // Otherwise drop just the line we added to an existing block.
    gradlefile = gradlefile.replace(/^.*\/\/Added by Moxtra.*$\n?/gm, "");

    writeFile(filePath, gradlefile);
  }
};
