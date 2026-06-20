

class cow
{
    Color = "Hai I am Cow and I am WHITE in Color";
}

class claf extends cow
{
     Color = "Hai I am Calf and I am BROWN in Color";

     Colors() : void
     {
        console.log("Cow --> " + this.Color)
        console.log("Calf ---> " +this.Color)
     }
}

let H = new claf();
H.Colors();