
class Lion
{

     K : string = "King of the Forest";  //instane/non-static variable
     static kids : number = 4;   //static variable
    
     den() : void    //created a method with name as DEN  and this method is NON-STATIC method (instance method)
     {
         console.log(this.K);   //this keyword used to access instance/non-static variable into non-static methods
         let C : string = "Brown";   //local variable
         console.log("Non-Static ---> The Color of the name is : " +C);
     }

     static kidnames() : void  //its a static method
     {
        const C : string = "Cubs";
        console.log("Static --> Lion Kids are called as : " +C);
     }


}


console.log("Static variable ---> The Kida Lion has " +Lion.kids);


