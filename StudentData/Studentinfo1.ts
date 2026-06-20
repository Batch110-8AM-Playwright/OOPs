class StudentIDDetails
{
    stdid() : void
    {
        console.log("The Student ID is : 4123");
    }
}
class StudentmarksDetails
{
        stdmarks() : void
        {
            console.log("The Student marks are : 918");
        }
        marksid() : void
        {
            let A = new StudentIDDetails();   //creating object reference for StudentIDDetails
            A.stdid();  //using object reference we are calling stdid method from  StudentIDDetails in StudentmarksDetails
        }
}
let B = new StudentmarksDetails();
B.stdmarks();
B.marksid();
