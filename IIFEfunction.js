
(function(){
    console.log('hello world');
    console.log(3+2);
})();

//IIEF->Immediate Invoke Function Experssion
//has no name declare within ()
//userful to load test data ,db connectivity before actual test scripts run -- any pre-req manage using this

(function()
{
    console.log("name is manju")
}
)();

(function(name){
    console.log(`${name} live in pune`);
}
)('manju');