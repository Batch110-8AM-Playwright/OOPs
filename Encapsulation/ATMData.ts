

class ATMInfo
{
    #pin : number;
    #name : string;
    #balance : number;
    #withdraw : number;


    setpin(userpin : number) : void   //its a userpin data coming from outside ATM
    {
        this.#pin = userpin;    //3456(userpin)  --> 3456 stores into #pin
    }

    getpin() : number
    {
        return this.#pin
    }
}

class ATMUser
{
    
    userInfo() : void
    {
        let A = new ATMInfo();
        A.setpin(9090);
        console.log("User Pin Validated as : " +A.getpin());
    }

}

let B = new ATMUser();
B.userInfo();