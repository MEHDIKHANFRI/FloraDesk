export function validation(){
    const nom =document.querySelector("#nomTitre");
    const scientifique = document.querySelector("#scientifique");
    const formPlante = document.querySelector("#formPlante");
    const regex = /^[A-Za-zÀ-ÿ ]+$/ ;
    formPlante.addEventListener("submit", e=>{
        e.preventDefault();
        if (!regex.test(nom.value.trim())) {
        alert("Le nom de la plante contient des caractères invalides.");
        return;
        }
        if(!regex.test(scientifique.value.trim())){
            alert("Le scientifique de la plante contient des caractères invalides");
            return;
        }
        alert("Le formulaire est valide!");

        document.querySelector("#dialogPlante").close();
    })
}