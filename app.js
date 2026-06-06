const container =
document.getElementById("readersContainer");

const player =
document.getElementById("player");

function showReaders(data){

cards.innerHTML="";

data.forEach(reader=>{

cards.innerHTML += `

<div class="card">

<h3>${reader.name}</h3>

<p>${reader.surah}</p>

<button onclick="
playAudio('${reader.audio}')
">

تشغيل

</button>

<button onclick="
addFavorite(${reader.id})
">

⭐ مفضلة

</button>

</div>

`;

});

}

showReaders(readers);

function playAudio(url){

player.src=url;

player.play();

}



search.addEventListener("keyup", () => {

    let value = search.value.toLowerCase();

    let result = readers.filter(r =>
        r.name.toLowerCase().includes(value)
    );

    showReaders(result);

});

function addFavorite(id){

let favorites =

JSON.parse(
localStorage.getItem("favorites")
)

||

[];

if(!favorites.includes(id)){

favorites.push(id);

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

alert("تمت الإضافة للمفضلة");

}

}
function darkMode(){

document.body.classList.toggle(
"dark"
);
function countZikr(btn,max){

let count =
parseInt(btn.dataset.count || 0);

if(count < max){

count++;

btn.dataset.count = count;

btn.innerHTML =
count + " / " + max;

if(count == max){
btn.innerHTML =
max + " / " + max + " ✅";
}

}

}
}