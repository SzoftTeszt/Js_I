// alert("Helló")
document.getElementById("paritas").innerHTML="Próba cseresznye!"

document.getElementById("hozzaad").onclick= ()=>{
    let ertek=document.getElementById("nevInput").value
    console.log(ertek)
    if (ertek){
        let elem = document.createElement("li")
        elem.innerHTML=ertek
        document.getElementById("lista").appendChild(elem)
        document.getElementById("nevInput").value=""
    }
}