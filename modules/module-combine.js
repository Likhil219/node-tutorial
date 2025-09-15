//we are importing the modules from another files here

const names = require('./module-names');
const sayHi = require('./module-function');

sayHi(names.likhil);   // we combined the 2 files here
sayHi(names.vardhan);
sayHi(names.rohith);
