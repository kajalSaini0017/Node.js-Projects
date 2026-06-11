import https from 'https';
import readline from 'readline'
import chalk from 'chalk';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

const apikey = '1eeccfb59edc61c8c944107e'

function getCurrency(baseCurrency) {
    const url = `https://v6.exchangerate-api.com/v6/${apikey}/latest/${baseCurrency}`

    https.get(url,(response)=>{
        let data = "";
        response.on('data',(chunk)=>{
            data += chunk;
          
        })
        response.on('end',()=>{
        const value = JSON.parse(data);
        if(!value){
            console.log("Error in the value ")
            rl.close()
            return;
        }
        else{
            rl.question(chalk.cyan(`Enter the amount : `),(amount)=>{
                  rl.question(chalk.cyan(`Enter The Convert Curreny (eg USD,INR,EUR) : `),(convertCurreny)=>{
                     
                    const convertvalue = convertCurreny.toUpperCase();
                     
                    const targetvalue = (value.conversion_rates[convertvalue]* amount).toFixed(2);

                    console.log(`${amount} ${baseCurrency} = ${targetvalue} ${convertvalue}`)
                    rl.close();

                  })
            })
        }

        })
        
    })
    
}
rl.question(chalk.yellow(`Enter the baseCurrency (eg USD,INR,EUR) : `),(baseCurrency)=>{
    getCurrency(baseCurrency.toUpperCase())
})