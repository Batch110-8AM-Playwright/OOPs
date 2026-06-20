

class cow
{
    cowColor = "Hai I am Cow and I am WHITE in Color";
}

class claf extends cow
{
     calfColor = "Hai I am Calf and I am BROWN in Color";

     Colors() : void
     {
        console.log("Cow --> " + this.cowColor)
        console.log("Calf ---> " +this.calfColor)
     }
}

let H = new claf();
H.Colors();