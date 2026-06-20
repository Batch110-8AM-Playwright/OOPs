

class cow
{
    Color = "Hai I am Cow and I am WHITE in Color";
    constructor()
    {
        console.log("Parent Constructor ---> " +this.Color)
    }
}

class claf extends cow
{
     Color = "Hai I am Calf and I am BROWN in Color";

     Colors() : void
     {
        //console.log("Cow --> " + super.Color)   //super keyword tries to access the parent data only
        console.log("Calf ---> " +this.Color)
     }

     constructor()
     {
        super();    //super() is used to call parent constructor
     }
}

let H = new claf();
H.Colors();