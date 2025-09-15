//fs - Module for file system operations

const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./modules/fs/first.txt', 'utf8'); // readFileSync - reads the content of a file synchronously
// 'utf8' - encoding format to read the file as a string

 console.log(first);

 writeFileSync('./modules/fs/second.txt', 'this is the second file second.txt',{flag:'a'}) 
 // writeFileSync - writes data to a file synchronously
// {flag:'a'} - appends the data to the file if it already exists - append means add to the end of the file
// if the file does not exist, it creates a new file