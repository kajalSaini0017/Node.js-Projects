import { fileURLToPath } from 'url'
import fs from 'fs'
import path from "path"
import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
function setfileName() {
      rl.question("Enter the file Name : ", handlefile)
}

function handlefile(filename) {
   const filepath = path.join(__dirname,filename);
   rl.question("Enter information :",(data)=>{
      fs.writeFileSync(filepath,data);
      console.log("File is successfully write");
      rl.close()
   } )
  
   
}


setfileName();