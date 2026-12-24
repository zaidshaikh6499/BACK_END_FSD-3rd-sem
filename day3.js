// const promiseObject = new Promise((resolve, reject) => {
//     let a = 10;
//     let b = 20;
//     if (a + b === 20) {
//         resolve("Promise resolved");
//     } else {
//         reject("Promise rejected");
//     }
// });

// promiseObject
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });




// const promiseOne = new Promise((resolve, reject) => {
//     let success = true;

//     setTimeout(() => {
//         if (success) {
//             resolve("ABES MADARCHOD");
//         } else {
//             reject("Error...");
//         }
//     }, 1000);
// });

// promiseOne
//     .then((message) => {
//         console.log(message);
//     })
//     .catch((error) => {
//         console.log(error);
//     });



// const userCredentials = new Promise((resolve, reject) => {
//     let username = "ZAID";
//     let password = "ZAID";

//     if (username === "ZAID" && password === "ZAID") {
//         resolve({ username, password });
//     } else {
//         reject("Error: Invalid username or password");
//     }
// });

// userCredentials
//     .then((credentials) => {
//         console.log("Username:", credentials.username);
//         console.log("Password:", credentials.password);
//     }
//     )
//     .catch((error) => {
//         console.log(error);
//     });



async function fetchData() {
    console.log("Fetching data...");
    const response = await fetch("./student.json");
    const data = await response.json();
    console.log(data);
    console.log("Data fetched successfully.");
}
async function test() {
    await fetchData();
}