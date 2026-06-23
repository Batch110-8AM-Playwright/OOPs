class firstshow
{
    ramcharanPlayer(game1 : string , runtime1 : number) : void
    {
        console.log("firstshow --> This Method deals with first part of the movie");
    }
}

class secondshow extends firstshow
{

    ramcharanPlayer(game2 : string , runtime2 : number) : void
    {
        console.log("secondshow --> This Method deals with Second part of the movie");
        super.ramcharanPlayer('Cricket', 100);
    }
   
}



let C = new secondshow();
C.ramcharanPlayer('Running', 90);







