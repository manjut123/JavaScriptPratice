let m=98;

if(m>=90)
{
    console.log("A GRADE");
     if(m>=95)
     {
        console.log("A++ GRADE");
     }
     else{
        console.log("great A grade");
     }
}
else
{ 
    if(m>=80)
    {
        console.log("B++ grade");
    }
    else{
        console.log("B grade")
    }

}

console.log("------------");
console.log("parallel if block ")//bad pratice to write - introduce bug,performance bad

let browser='opera';

if(browser==='chrome')
{
    console.log("launch chrome");
}
if(browser==='opera')
{
    console.log("launch opera");
}
if(browser==='edge')
{
    console.log("launch edge");
}
if(browser==='firefox')
{
    console.log("launch firefox");
}
else{
    console.log("invalid browser...")
}

console.log("if-elseif block")//no bug but performance is bad

if(browser==='chrome')
{
    console.log("launch chrome");
}
else if(browser==='opera')
{
    console.log("launch opera");
}
else if(browser==='edge')
{
    console.log("launch edge");
}
else if(browser==='firefox')
{
    console.log("launch firefox");
}
else{
    console.log("invalid browser...")
}
