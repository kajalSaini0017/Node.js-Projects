import readline from 'readline';

const rl = readline.createInterface({
     input: process.stdin,
     output: process.stdout,
})

const todo = []

const showMenu = ()=>{
        console.log("----SHOW MENU -----")
        console.log("1-> Add task");
        console.log("2-> view Tasks");
        console.log("3-> Exit ");
        rl.question("Choose option :", handleoptions)
}

const handleoptions = (option)=>{
   if(option === "1"){
    rl.question('Enter your task : ', (task)=>{
         todo.push(task);
         console.log("task Add successfully\n")
         showMenu()
    })
   
   }
   else if(option === "2"){
    console.log('Your Task is Here')
     todo.forEach((value,index)=>{
          console.log(`${index + 1} : ${value}`);
     })
     showMenu()
   }

   else if(option === "3"){
    console.log("Good Bye");
    rl.close()
   }
   else{
    console.log("Invalid Option Plz Select again");
    showMenu();
   }

}
showMenu()