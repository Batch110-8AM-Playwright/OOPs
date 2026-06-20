

class   colorsofrainbow
{
        violet() : void   //non-static method
        {
            console.log("Hai I am VIOLET --> Non-Static method");
        }


        static indigo() : void   //static method
        {
            console.log("Hai I am INDIGO --> Static method");
        }
}

let H = new colorsofrainbow();

H.violet(); //calling non-static method using object reference
colorsofrainbow.indigo();  //calling static method using classname reference



