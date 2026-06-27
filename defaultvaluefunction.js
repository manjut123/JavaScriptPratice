function login(name,pwd,role='admin')
{
    console.log(name,pwd,role);
}

test('manju','test222'); //default role admin printed which is default paramater

test('fena','test223','guest');

function loginapp(name,pwd,role='admin',status='active',id=44)
{
    console.log(name,pwd,role,status,id);
}

loginapp('jaya','tets33');
loginapp('kira','eret','seller');
loginapp('hena','test','inactive'); //wrong mapping as inactive assign to role

loginapp('kira','eret',null,33,'test');