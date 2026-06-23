interface hloan
{
    homeloan():void;
}
interface ploan
{
    personalloan() : void;
}

interface ccard
{
    creditcard() : void;
}

class MyAccount implements ccard, ploan, hloan
{

    creditcard() : void
    {
        console.log("My credit number is 4386280003101234");
    }

    personalloan() : void
    {
        console.log("My Personal Loan requirement is 1500000");
    }

    homeloan():void
    {
        console.log("I Need Home Loan of 8000000");
    }

    mydebitcarddetails()
    {
        console.log("My Debit card is ICICI Bank - Sapphiro")
    }

}

let A = new MyAccount();
A.creditcard();
A.homeloan();
A.personalloan();
A.mydebitcarddetails();