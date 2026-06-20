class laxmaiah
{
    lax() : void
    {
        console.log("Hai I am Father of SnNTR");
    }
}
class SnNTR extends laxmaiah
{
    sntr() : void
    {
        console.log("Hai I am Father of HariKrishna");
    }
}
class harikrishna extends SnNTR
{
    hari(): void
    {
        console.log("Hai I am Father of JnNTR")
    }
}
class JnNTR extends harikrishna
{
    jntr() : void
    {
        console.log("Hai I am son of HariKrishna");
    }
}

let J = new JnNTR();
J.lax();

let S = new SnNTR();
S.sntr();
