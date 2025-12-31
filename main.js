let ulInformation= document.querySelector(".all-content .info");
let contentData = document.querySelector(".all-content .content");


// get the user 


function getUsers(url) {
    fetch(url)
        .then(response => {
            if(response.ok){
                return response.json()
            }
        })  // ← json() reads the response body and converts it into a JavaScript object.
        .then(res => {
            CreateListOfName(res)
        })
        .catch(error => console.log(error))
}



// create the list of name and email
function CreateListOfName(response){
    // do not forget the loop on the list of  api list as array wrapping all item in list to make ul
    for(let i=0 ; i<response.length ; i++){
        let listLi = document.createElement("li");
        let createh2 = document.createElement("h2");
        createh2.className = "name";
        createh2.appendChild(document.createTextNode(response[i].name));
        listLi.appendChild(createh2)
        let createP = document.createElement("p");
        createP.className = "email";
        createP.appendChild(document.createTextNode(response[i].email));
        listLi.appendChild(createP);
        ulInformation.appendChild(listLi);
        listLi.addEventListener("click", function () {
            filterNameGet(response[i].id);
            selectedElement(this);
        });
    }
}

function selectedElement(ele){
    let elementsRe=Array.from(document.getElementsByClassName("selected"));
    elementsRe.forEach(element=>{
        element.classList.remove("selected");
    })
    ele.classList.add("selected");
}

function filterNameGet(id){
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
    .then(response=> response.json())
    .then(res=>createContentDiv(res))
    .catch(error=>alert(error))
}


function createContentDiv(response){
    contentData.innerHTML="";
    for(let i = 0 ; i < response.length ;i++){
        let createDataDiv = document.createElement("div");
        createDataDiv.className = "data";

        let h3Title = document.createElement("h3");
        h3Title.appendChild(document.createTextNode(response[i].title));
        createDataDiv.appendChild(h3Title);

        let pBody = document.createElement("p");
        pBody.appendChild(document.createTextNode(response[i].body));
        createDataDiv.appendChild(pBody);

        contentData.appendChild(createDataDiv);
    }
}

getUsers("https://jsonplaceholder.typicode.com/users");