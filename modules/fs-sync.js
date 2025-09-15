//fs - synchronous file system operations
// synchonously - blocking the execution of the next line of code until the current line is executed 

const {readFileSync, writeFileSync} = require('fs');
const first = readFileSync('./modules/fs/first.txt', 'utf8');
const second = readFileSync('./modules/fs/second.txt', 'utf8');

console.log(first);
writeFileSync('./modules/fs/result-sync.txt',
    `Here is the result : ${first}, ${second}`) 
// writeFileSync - writes data to a file synchronously
// {flag:'a'} - appends the data to the file if it already exists - append means add to the end of the file
// if the file does not exist, it creates a new file

const result = readFileSync('./modules/fs/result-sync.txt', 'utf8');
console.log(result);