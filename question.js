var i=1;
var j=0;

var pbien = 0;
var pinso =0;
var pvisio =0;
var pcele =0;
var pmedia =0;
var pconcer =0;
var pepi =0
var plead =0;
// async function qgenerator(c){
//     const question = await fetch('my.json');
//     const data = await question.json();
//     const q = data.bienfaiteur[1];
//     const mp = document.getElementById("vide");
//     mp.innerHTML = q;
// }
async function vao(){
        const reponse = await fetch('my.json');
        const données = await reponse.json();
        for (var parent in données){
            for(var enfant of données[parent]){
                if(enfant.includes('Q'+ j+' ')){
                    document.getElementById("vide").innerHTML = `${enfant}`;
                }
            }
        }
}

async function qgenerator(val) {
    try {
        const response = await fetch('my.json');
        const data = await response.json();
        var found = false;
        for (var mot in data) {
                for (var phrase of data[mot]) {
                    if (phrase.includes('Q'+i) && i<65) {
                        document.getElementById("ok").innerHTML =   `Mot trouvé : ${mot}`;
                        found = true;
                        switch (mot) {
                            case "bienfaiteur":
                                pbien = parseInt(pbien) + parseInt(val);
                                break;
                            case "insoumis":
                                pinso = parseInt(pinso)+ parseInt(val);
                                break;
                            case "visionnaire":
                                pvisio = parseInt(pvisio) + parseInt(val);
                                break;
                            case "célébrité":
                                pcele = parseInt(pcele)+ parseInt(val);
                                break;
                            case "médiateur":
                                pmedia = parseInt(pmedia)+ parseInt(val);
                                break;
                            case "conservateur":
                                pconcer = parseInt(pconcer)+ parseInt(val);
                                break;
                            case "épicurien":
                                pepi = parseInt(pepi)+ parseInt(val);
                                break;
                            case "leader":
                                plead = parseInt(plead)+ parseInt(val);
                                break;
                                default:
                                    console.log("Mot inconnu : " + mot);
                                    break;
                            }
                        break;
                    }    
                }
                
            if (found) break;
        }
        
        if (!found) {
            document.getElementById("vide").innerHTML = "Aucun mot trouvé dans les phrases.";
        }
    } catch (error) {
        console.error('Erreur lors de la récupération des données:', error);
        document.getElementById("vide").innerHTML = "Erreur lors de la récupération des données.";
    }
    j=parseInt(i)+parseInt(1);

    i=i+1;
    vao();
    if (i>65){
        var monReponse = document.getElementById("question");
        monReponse.setAttribute('hidden',true);
        var monDivcache = document.getElementById("rep");
        monDivcache.removeAttribute('hidden');
        document.body.style.backgroundColor = "white";
    }
}

function get(){ 
    var r = document.getElementsByName("ok");
    for ( const radio of r){
        if (radio.checked){
            valeur = radio.value;
            console.log(`valeur ${valeur}`);
            
            break;
        }
    }
    qgenerator(valeur);
}
function afficher(){
    let tab = [
        {nom:"bienfaiteur",val:pbien},
        {nom:"insoumis",val:pinso},
        {nom:"visionnaire",val:pvisio},
        {nom:"celebrite",val:pcele},
        {nom:"mediateur",val:pmedia},
        {nom:"conservateur",val:pconcer},
        {nom:"epicurien",val:pepi},
        {nom:"leader",val:plead},
    ];
    let z,y;
    for (z=0;z<8;z++){
        for (y=z+1;y<7;y++){
            if (tab[z].val<tab[y].val){
                let temp = tab[z];
                tab[z] = tab[y];
                tab[y] = temp; 
            }
        }
    }
    // console.log(`tab1 = ${tab[1].nom}`);
    document.getElementById("premier").innerText = tab[0].nom;
    document.getElementById("second").innerText = `${tab[1].nom}`;
    document.getElementById("troisieme").innerText =`${tab[2].nom}` ;
    document.getElementById("dernier").innerText = `${tab[7].nom}`;


    let point = [
        {nom:4,valeur:"cedric"},
        {nom:2,valeur:"ceric"},
        {nom:3,valeur:"dric"},
        {nom:8,valeur:"cric"}
    ]
    let i;
    for(i=0;i<4;i++){
    console.log(point[i].nom);
    }
    // for (i=0;i<8;i++){
    //     console.log(tab[i]);
    // }

    // document.getElementById("premier").innerHTML = `${tab[0]}`;
    // document.getElementById("second").innerHTML = `${tab[1]}`;
    // document.getElementById("troisieme").innerHTML =`${tab[2]}` ;
    // document.getElementById("dernier").innerHTML = `${tab[7]}`;

    let plusGran = pbien;
    if (plusGran<pinso){
        plusGran = pinso;
    }
    if (plusGran<pvisio){
        plusGran = pvisio;
    }
    if (plusGran<pcele){
        plusGran = pcele;
    }
    if (plusGran<pmedia){
        plusGran = pmedia;
    }
    if (plusGran<pconcer){
        plusGran = pconcer;
    }
    if (plusGran<pepi){
        plusGran = pepi;
    }
    if (plusGran<plead){
        plusGran = plead;
    }    

        document.getElementById("c").textContent = `bienfaiteur = ${pbien}`;
        document.getElementById("d").innerHTML = `insoumis = ${pinso}`;
        document.getElementById("e").innerHTML = `visionnaire = ${pvisio}`;
        document.getElementById("f").innerHTML = `celebrite = ${pcele}`;
        document.getElementById("g").innerHTML = `mediateur = ${pmedia}`;
        document.getElementById("h").innerHTML = `conservateur = ${pconcer}`;
        document.getElementById("i").innerHTML = `epicurien = ${pepi}`;
        document.getElementById("j").innerHTML = `leader = ${plead}`;
        document.getElementById("lany").innerHTML = `plus Grand = ${plusGran}`;
}

var v1=0;
var v2=0;
var k=0;
var monLab = document.querySelectorAll(".mm");
function select(){
    var r = document.getElementsByName("ok");
    k=0;
    for (const radio of r){
            monLab[k].style.backgroundColor = "white";
            k=k+1;
    }
    k=0;
    for (const radio of r){
        if (radio.checked){
            monLab[k].style.backgroundColor = " rgb(255, 182, 150)";
        } else {
            k=k+1;
        }
    }
    k=0;
}
setInterval(select,100);
setInterval(afficher,100);