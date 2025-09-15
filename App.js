//Asynchronous way of reading a file
//Asynchronously - non-blocking the execution of the next line of code until the current line is executed
const {readFile, writeFile, read} = require('fs');

readFile('./modules/fs/first.txt', 'utf8', (err, result) =>{
    if(err){
        console.log(err);
        return;
    }
    const first = result;
    readFile('./modules/fs/second.txt', 'utf8', (err, result) =>{
        if(err){
            console.log(err);
            return;
        }
        const second = result;
        writeFile('./modules/fs/result-async.txt',
        `Here is the result : ${first}, ${second}`, (err, result) =>{
            if(err){
                console.log(err);
                return;
            }
            console.log('done with this task');
        })
    })


})