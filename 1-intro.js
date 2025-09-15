//__dirname  - path of the curreent directory
//__filename - path of the current file
//require     - function to use modules (CommonJS)
//module      - info about current module (file)
//process     - info about env where the program is being executed

console.log(__filename);
setInterval(() =>{
    console.log("Hello World")
},2000)  // prints Hello World every 2 seconds

// To run this file use command: node App.js