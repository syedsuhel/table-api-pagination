var xhttp= new XMLHttpRequest();

xhttp.onreadystatechange=function(){
    if (this.readyState == 4 && this.status == 200) {
        var responseText = xhttp.responseText;
        var jsonRes = JSON.parse(responseText);
        console.log(jsonRes);
        
    }
}

function getAPIdata(){
    xhttp.open("GET","https://dummyjson.com/products", true);
    xhttp.send();
}