class StudentIDDetails
{
   static K : string = "King";
    stdid() : void
    {
        console.log("The Student ID is : 4123");
    }
}
class StudentmarksDetails extends StudentIDDetails   //child class refers (extends) parent class
{
        stdmarks() : void
        {
            console.log("The Student marks are : 918");
        }
        static hello(): void
        {
                console.log(this.K);
        }
    }
let B = new StudentmarksDetails();
B.stdmarks();
B.stdid();
//console.log(B.K);

let A = new StudentIDDetails();
//console.log(A.Q);

StudentmarksDetails.hello();