import { error } from 'console';
import {createReadStream, createWriteStream } from 'fs'
import path from 'path'


const inputPath=path.join(import.meta.dirname,"input.txt")
const outputPath = path.join(import.meta.dirname, "output.txt")

const reableStream = createReadStream(inputPath,{

  encoding:"utf-8",
  highWaterMark:16
});



const writebleStream = createWriteStream(outputPath);



reableStream.on("data", (chunk) => {
  console.log("Buffer(chunk) : ", Buffer.from(chunk));
  console.log(" Received chunk: ", chunk);
  writebleStream.write(chunk);
})
reableStream.on("end", () => {
  console.log("file read completed");
  writebleStream.end();
});


// reableStream.pipe(writebleStream);


writebleStream.on("error", (err)  => console.log("error: ", err) )
 reableStream.on("error", (err) => console.log("error: ", err));


