// there are built -in -modules in node js
// os - operating system module 
// path - path module
// fs - file system module
// http - http module
// url - url module

const os = require('os');

const user = os.userInfo();
console.log(user);

// method returns the system uptime in seconds
console.log(`The system uptime is ${os.uptime} seconds`);

const currentOs = {
    name : os.type(),
    release:os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
}
console.log(currentOs);