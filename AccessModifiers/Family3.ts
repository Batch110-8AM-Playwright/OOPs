class father
{
   protected bankBalance : number = 15000;   //now its private
}

class son extends father
{
    checkBalance() : void
    {
        console.log("The Child balance is : " +this.bankBalance)
    }
}

class sonFriend
{
    checkBalance() : void
    {
        console.log("The Child balance is : " +this.bankBalance)
    }
}

let K = new son();
K.checkBalance();