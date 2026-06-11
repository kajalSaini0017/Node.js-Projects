import https from 'https';
import chalk from 'chalk';


const getapi = () => {
    const url = "https://official-joke-api.appspot.com/random_joke"
  
   https.get(url,(response)=>{
       let data = "";
       response.on('data',(chunk)=>{
          data += chunk;
       })
       response.on('end',()=>{
         const joke = JSON.parse(data)
         console.log(`Here is your ${joke.type} joke`);
         console.log(chalk.red(`1 ${joke.setup}`))
         console.log(chalk.bgRed(`1 ${joke.punchline}`))
       })
       response.on('error',(err)=>{
        console.log(`Error Message fetching ${err.message} `)
       })
   })
}
getapi();

