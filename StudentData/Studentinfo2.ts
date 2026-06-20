class StudentIDDetails
{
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
}
let B = new StudentmarksDetails();
B.stdmarks();
B.stdid();

