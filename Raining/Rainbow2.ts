

class   colorsofrainbow
{

        R : string = "Red";   //instance or non-static variable
        static G : string = "Green";  //static variable


        violet() : void   //non-static method
        {
            console.log("Hai I am VIOLET --> Non-Static method");
            console.log("Non-static method accessing , non-static variable : " +this.R);
            console.log("Non-static method accessing , static variable : " +this.G);

        }


        static indigo() : void   //static method
        {
            console.log("Hai I am INDIGO --> Static method");
            console.log("Static method accessing , non-static variable : " +this.R);
            console.log("Static method accessing , static variable : " +this.G);
        }
}

let H = new colorsofrainbow();

H.violet(); //calling non-static method using object reference
console.log("-----------------------------------------------------------")
colorsofrainbow.indigo();  //calling static method using classname reference



