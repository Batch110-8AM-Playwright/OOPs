

class   colorsofrainbow
{

        violet() : void   //non-static method
        {
            console.log("Hai I am VIOLET --> Non-Static method");
            this.red();
        }


        static indigo() : void   //static method
        {
            console.log("Hai I am INDIGO --> Static method");
            this.green();
        }

        red() : void   //non-static method
        {
            console.log("Hai I am RED --> Non-Static method");
            //indigo();  //ReferenceError: indigo is not defined
        }


        static green() : void   //static method
        {
            console.log("Hai I am GREEN --> Static method");
            //violet();   //ReferenceError: violet is not defined
        }
}

let H = new colorsofrainbow();

colorsofrainbow.indigo();

H.violet();



