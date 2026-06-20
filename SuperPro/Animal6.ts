

class cow
{
    Speed() : void
    {
        console.log("Cow ---> Hai I am Run more speed than CALF")
    }
}

class calf extends cow
{
    Speed() : void
    {
        super.Speed();   //super keyword used to call the parent method
        console.log("Calf ---> Hai I am yet to walk")
    }
}

let G = new calf();
G.Speed()



