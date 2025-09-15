const path = require('path')  // path module
// path module - provides utilities for working with file and directory paths

console.log(path.sep) // returns the platform-specific file separator

const filepath = path.join('/modules', 'path-built-in.js');
console.log(filepath); // joins the all paths together

const base = path.basename(filepath);
console.log(base); // returns the last portion of a path

const absolute = path.resolve(__dirname, 'modules', 'path-built-in.js');
console.log(absolute); // returns the absolute path
// __dirname - returns the directory name of the current module