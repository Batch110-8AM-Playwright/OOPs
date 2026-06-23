

abstract class LibraryBook22
{   
    totalBooksorder :  number = 110;

    todayBooks() : void
    {
        let tbooks : number = 45;
        console.log("The Books Delivered Today : " +tbooks);
    }

    abstract tomorrowBooks() : void;
}

class LibraryBook23 extends LibraryBook22
{
        tomorrowBooks(): void
        {
              let tomobooks : number = 65;
            console.log("The Books Delivered Tomorrow  : " +tomobooks);
        }
}

let obj23 = new LibraryBook23();
obj23.todayBooks();
obj23.tomorrowBooks();

