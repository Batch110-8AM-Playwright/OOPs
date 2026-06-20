

class cow
{
    cowSpeed() : void
    {
        console.log("Cow ---> Hai I am Run more speed than CALF")
    }
}

class calf extends cow
{
    calfSpeed() : void
    {
         console.log("Calf ---> Hai I am yet to walk")
    }
}

let G = new calf();
G.cowSpeed()
G.calfSpeed()


