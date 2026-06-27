function selectCountryfromDropdown(...countryName)
{
    console.log("select country "+countryName);
    console.log(countryName.length);

    for(let e of countryName)
    {
        console.log(e);
    }
};

selectCountryfromDropdown('india','UK','UAE');

/**
 * 
 * @param {string} name 
 * @param  {...any} details 
 */

function filldetails(name,...details) //first param is string
{
    console.log("checking details for "+name,details);
    
    for(let e of details)
    {
        console.log(e);
    }

};


filldetails('resha',43,'india',32.33,'geetasession');

/**
 * 
 * @param {number} age 
 * @param  {...any} details 
 */
function userdata(age,...details){
    console.log(age,details);
}

userdata(3332,'kp',332,'fklk');