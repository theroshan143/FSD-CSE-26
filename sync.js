function register(){
    waitfordelay(10000);
    console.log("Registering...")
}
function login(){
    waitfordelay(5000);
    console.log("Logging in...")
}
function getData(){
    waitfordelay(4000);
    console.log("Fetching data...")
}
function displayData(){
    waitfordelay(6000);
    console.log("View user Data...")
}
function waitfordelay(ms){
    const start = new Date().getTime();
    let end = start;
    while(end<start+ms){
        end = new Date().getTime();
    }
}
register();
login();
getData();
displayData();
console.log("Call another Application");