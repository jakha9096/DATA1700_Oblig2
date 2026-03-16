function fetchUser(){
    fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(function(response) {
        return response.json();
    })
    .then(functio(data)){
        console.log(data);
    })
    .catch(function(error)){
        console.error("Error:",error);
    });
}