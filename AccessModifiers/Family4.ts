class father
{
   bankBalance : number = 15000;   //now its private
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
        let T = new father();
        console.log(T.bankBalance)

    }
}

let K = new sonFriend();
K.checkBalance();
