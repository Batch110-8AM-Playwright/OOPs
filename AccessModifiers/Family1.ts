class father
{
   private bankBalance : number = 15000;   //default gives the value to child with private
}

class son extends father
{
    checkBalance() : void
    {
        console.log("The Child balance is : " +this.bankBalance)
    }
}

let K = new son();
K.checkBalance();