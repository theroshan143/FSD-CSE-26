function register(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Registering...");
            resolve();
        }, 1000);
    });
}

function login(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Logging in...");
            resolve();
        }, 500);
    });
}

function getData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Fetching data...");
            resolve();
        }, 400);
    });
}

function displayData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("View user Data...");
            resolve();
        }, 600);
    });
}


console.log("Starting process...");
register()
        .then(login)
        .then(getData)
        .then(displayData)
        .catch((error) => {
            console.error("Error occurred:", error);
        });

console.log("Call another Application");