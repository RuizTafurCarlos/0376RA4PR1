//RA3Ex7 - Activitats ràpides DOM JS

//1 - Selecció: Usa querySelector per canviar el color d'un <h1> quan la pàgina carregui.

let h1 = document.querySelector("#titol-principal")
console.log(h1)
h1.style.color = "Green";

//2 - Contingut: Fes que un paràgraf <p> mostri "Hola Món" usant textContent.

let p = document.querySelector("p");
p.textContent = "Hola Món"

//3 - Atributs: Canvia la 'src' d'una imatge <img> usant setAttribute.

let img = document.querySelector("#imatge-canviant")
img.setAttribute("src", "tabien.jpg")

//4 - Estils: Canvia el color de fons (backgroundColor) d'un element en fer-li clic.

function canviarfons() {
    let caixa = document.querySelector("#caixa-estil");
    caixa.style.backgroundColor = "orange";
}
let elMeuBotoDeLaCaixa = document.querySelector("#caixa-estil");
elMeuBotoDeLaCaixa.addEventListener('click', canviarfons);

//5 - Classes: Crea un botó que afegeixi/tregui la classe 'actiu' amb classList.toggle.

function afegirtregui() {
    let text = document.querySelector("#text-classe");
    text.classList.toggle("actiu");
}

let boto = document.querySelector("#boto-toggle");
boto.addEventListener('click', afegirtregui);

//6 - Esdeveniments: Afegeix un addEventListener a un botó perquè tregui una alerta (alert).

function llançaralerta() {
    alert("clica otra vez para confirmar");
}

let botoalerta = document.querySelector("#boto-alerta");
botoalerta.addEventListener('click', llançaralerta);

//7 - Estructura: Crea un nou <li> amb createElement i afegeix-lo a una <ul> amb appendChild.

function afegirallista() {
    let llista = document.querySelector("#llista-compra");
    let nouitem = document.createElement("li");
    nouitem.textContent = "macako";
    llista.appendChild(nouitem);
}

let botoafegir = document.querySelector("#boto-afegir");
botoafegir.addEventListener('click', afegirallista);

//8 - Eliminació: Fes que un element desaparegui en fer-li clic usant el mètode remove().

function eliminarelement() {
    let element = document.querySelector("#element-eliminar");
    element.remove();
}

let diveliminar = document.querySelector("#element-eliminar");
diveliminar.addEventListener('click', eliminarelement);