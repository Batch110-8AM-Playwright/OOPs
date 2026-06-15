
class Lion
{

     K : string = "King of the Forest";  //instane/non-static variable
     static kids : number = 4;   //static variable
    
     den() : void    //created a method with name as DEN  and this method is NON-STATIC method (instance method)
     {
         console.log(this.K);   //this keyword used to access instance/non-static variable into non-static methods
         let C : string = "Brown";   //local variable
         console.log("The Color of the name is : " +C);
     }


}

let N = new Lion();

console.log(N.K); //here we are accessing the instance variable using OBJECT REFERENCE
console.log("----------------------------------------------------------------------")
N.den();  //here we are calling the method with OBJECT REFERENCE



