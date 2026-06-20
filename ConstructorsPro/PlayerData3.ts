

class playerInfo
{
        playerId;
        constructor(pid : number)
        {
                this.playerId = pid ;   //storing pid value into playerId
        }
        playerJersey(pname : string)
        {
            console.log("The Player Jersey Number is : " +this.playerId);
            console.log("The Player Name is : " +pname);
        }

        playerGame(pgame : string)
        {
            console.log("The Player Jersey Number is : " +this.playerId);
            console.log("The Player Game is : " +pgame);
        }

        playerstate(pstate : string)
        {
            console.log("The Player Jersey Number is : " +this.playerId);
            console.log("The Player State is : " +pstate);
        }

}

let T = new playerInfo(10);
T.playerJersey('Sachin')
T.playerGame("Cricket")
T.playerstate('Maharastra');

