

class playerInfo
{
        playerJersey(pjersey : number , pname : string)
        {
            console.log("The Player Jersey Number is : " +pjersey);
            console.log("The Player Name is : " +pname);
        }

        playerGame(pjersey : number , pgame : string)
        {
            console.log("The Player Jersey Number is : " +pjersey);
            console.log("The Player Game is : " +pgame);
        }

        playerstate(pjersey : number , pstate : string)
        {
            console.log("The Player Jersey Number is : " +pjersey);
            console.log("The Player State is : " +pstate);
        }

}

let T = new playerInfo();
T.playerJersey(10, 'Sachin')
T.playerGame(10, "Cricket")
T.playerstate(10, 'Maharastra');

