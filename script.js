// AJAX -> Asynchronous Javascript And XML
// AJAJ -> Asynchronous Javascript And JSON

function populateTable(data) {
    tableBody.innerHTML = "";
    for (i = 0; i < data.length; i++) {
        var tr = document.createElement("tr");
        var td1 = document.createElement("td")
        var td2 = document.createElement("td")
        var td3 = document.createElement("td")
        var td4 = document.createElement("td")
        var td5 = document.createElement("td")
        var td6 = document.createElement("td");
        var td7 = document.createElement("td");
        var td8 = document.createElement("td");
        var img = document.createElement("img");

        td1.innerText = data[i].id
        td2.innerText = data[i].title
        td3.innerText = data[i].description
        td4.innerText = data[i].category
        td5.innerText = data[i].price
        td6.innerText = data[i].stock
        td7.innerText = data[i].sku
        img.setAttribute("src", data[i].images[0]);
        img.style.height = "100px"
        td8.appendChild(img);
        tr.appendChild(td1)
        tr.appendChild(td2)
        tr.appendChild(td3)
        tr.appendChild(td4)
        tr.appendChild(td5)
        tr.appendChild(td6)
        tr.appendChild(td7)
        tr.appendChild(td8)
        tableBody.appendChild(tr);

    }

};

function paginate(num){
    document.querySelector("#pagination-ul").innerHTML = "";
    for (i=0; i<num; i++){
        //<li class="page-item"><
        // a class="page-link" href="#">Previous</a>
        // </li>

    var li = document.createElement("li");
    var div = document.createElement("div");
        li.setAttribute("class", "page-item");
        // a.setAttribute("class", "page-link");
        div.setAttribute("onclick", "getAPIData("+parseInt((i))+")");
        div.setAttribute("class", "page-link");
        div.innerHTML = i+1;
        li.appendChild(div);
        document.querySelector("#pagination-ul").appendChild(li);
    }
};


var xhttp = new XMLHttpRequest();

xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
        var responseText = xhttp.responseText;
        var jsonRes = JSON.parse(responseText);
        console.log(jsonRes);
        var pages = Math.ceil(jsonRes.total / jsonRes.limit);
        populateTable(jsonRes.products)
        paginate(pages)

    }
};


function getAPIData(skipNum=0) {
    xhttp.open("GET", "https://dummyjson.com/products?skip="+skipNum*30, true);
    xhttp.send();
};
