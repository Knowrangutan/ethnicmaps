let majority  = false ;
let ethnic = "None";
document.getElementById("numbers").style.visibility="hidden";


let overlay = null;
async function popup(id){
        const dataLoad = await fetch("stats.json");
    const data = await dataLoad.json();

    const popup = document.getElementById("popup");
    const element = document.getElementById(id);
    const parent= document.getElementById("map");
    const text = document.getElementById("nameSub");
    const  Pstat = document.getElementById("PPstat");


    const elementMeasurement= element.getBoundingClientRect();
    const parentMeasurement= parent.getBoundingClientRect();
    

    const centerX = elementMeasurement.left + elementMeasurement.width / 2 - parentMeasurement.left;
    const centerY = elementMeasurement.top + elementMeasurement.height / 2 - parentMeasurement.top;
    

    text.innerText = id;

    popup.style.left = `${centerX}px`;
    popup.style.top = `${centerY}px`;
    popup.style.display= "inline";
    removeOverlay()
    
    overlay = element.cloneNode();
    overlay.removeAttribute("id"); // eviter bug aveg id
    overlay.style.stroke = "black"; 
    overlay.style.strokeWidth = "7px";
    overlay.style.strokeLinejoin = "round";
    overlay.style.pointerEvents = "none";//eviter bugs onmouseenter sur overlay
    overlay.style.fill = "none";
    element.ownerSVGElement.appendChild(overlay);
    

    const cities = [];

    const districts = [];
    if(cities.includes(id)){
        Pstat.innerText = `Part of ${districts[cities.indexOf(id)]} census`;
    } else if (ethnic === "None") {
        Pstat.innerText = `Population : ${(data[id]["population"]).toLocaleString("fr-FR")}`;
    } else if (majority === true){
         Pstat.innerText = `Most important ethnic group : ${Object.keys(data[id]["majority"])[0]} : ${Object.values(data[id]["majority"])[0].toLocaleString("fr-FR")} (${(Object.values(data[id]["majority"])[0] * 100 / data[id]["population"]).toFixed(2)}%)`;

    }
        else {
        let percEthnic = (data[id]["ethnics"][ethnic] * 100 / data[id]["population"]).toFixed(2);
        Pstat.innerText = `${ethnic} : ${(data[id]["ethnics"][ethnic]).toLocaleString("fr-FR")} (${percEthnic}%)`;
    }



 




}
function removeOverlay() {
    if (overlay) {
        overlay.remove();
        overlay = null;
    }
}
function popupHide(){
    const popup = document.getElementById("popup");
    popup.style.display="none";
    const  Pstat = document.getElementById("PPstat");
    Pstat.innerText = "";


}//mezhgoriye déduis

async function color() {
    const dataLoad = await fetch("stats.json");
    const data = await dataLoad.json();
    
    const my_list = ["Abzelilovsky District","Alsheyevsky District","Arkhangelsky District","Askinsky District","Aurgazinsky District","Bakalinsky District","Baltachevsky District","Baymaksky District","Belebeyevsky District","Belokataysky District","Beloretsky District","Birsky District","Bizhbulyaksky District","Blagovarsky District","Blagoveshchensky District","Buraevsky District","Burzyansky District","Buzdyaksky District","Chekmagushevsky District","Chishminsky District","Davlekanovsky District","Duvansky District","Dyurtyulinsky District","Fyodorovsky District","Gafuriysky District","Iglinsky District","Ilishevsky District","Ishimbaysky District","Kaltasinsky District","Karaidelsky District","Karmaskalinsky District","Khaybullinsky District","Kiginsky District","Krasnokamsky District","Kugarchinsky District","Kushnarenkovsky District","Kuyurgazinsky District","Mechetlinsky District","Meleuzovsky District","Mishkinsky District","Miyakinsky District","Nurimanovsky District","Salavatsky District","Sharansky District","Sterlibashevsky District","Sterlitamaksky District","Tatyshlinsky District","Tuymazinsky District","Uchalinsky District","Ufimsky District","Yanaulsky District","Yermekeyevsky District","Zianchurinsky District","Zilairsky District","Agidel City","Kumertau City","Mezhgorye City","Neftekamsk City","Oktyabrsky City","Salavat City","Sibay City","Sterlitamak City","Ufa City"];
    const allColorLoad = await fetch ("colors.json");
    const allColor = await allColorLoad.json()

    if(majority === true){

        my_list.forEach(function (element){

            
            if(data[element]["majority"]){
                const majEthnic = Object.keys(data[element]["majority"])[0];
                const majNumber = data[element]["majority"][majEthnic];
                let percent = ((majNumber * 100 )/data[element]["population"]).toFixed(2);

                if(percent >= 90 ){document.getElementById(element).style.fill= allColor[majEthnic][7];}  
                else if(percent >= 70){document.getElementById(element).style.fill= allColor[majEthnic][6];}
                else if(percent >= 50){document.getElementById(element).style.fill= allColor[majEthnic][5];}
                else if(percent >= 35){document.getElementById(element).style.fill= allColor[majEthnic][4];}
                else if(percent >= 20){document.getElementById(element).style.fill= allColor[majEthnic][3];}
                else if(percent >= 10){document.getElementById(element).style.fill= allColor[majEthnic][2];}
                else if(percent >= 3){document.getElementById(element).style.fill= allColor[majEthnic][1];}
                else {document.getElementById(element).style.fill= allColor[majEthnic][0];}
            }

            if(element === "Aznakayevo City"){
                document.getElementById(element).style.fill = document.getElementById("Aznakayevsky District").style.fill;
            } else if(element === "Bavly City"){
                document.getElementById(element).style.fill = document.getElementById("Bavlinsky District").style.fill;
            } else if(element === "Almetyevsk City"){
                document.getElementById(element).style.fill = document.getElementById("Almetyevsky District").style.fill;
            } else if(element === "Bugulma City"){
                document.getElementById(element).style.fill = document.getElementById("Bugulminsky District").style.fill;
            } else if(element === "Buinsk City"){
                document.getElementById(element).style.fill = document.getElementById("Buinsky District").style.fill;
            } else if(element === "Chistopol City"){
                document.getElementById(element).style.fill = document.getElementById("Chistopolsky District").style.fill;
            } else if(element === "Leninogorsk City"){
                document.getElementById(element).style.fill = document.getElementById("Leninogorsky District").style.fill;
            } else if(element === "Nizhnekamsk City"){
                document.getElementById(element).style.fill = document.getElementById("Nizhnekamsky District").style.fill;
            } else if(element === "Nurlat City"){
                document.getElementById(element).style.fill = document.getElementById("Nurlatsky District").style.fill;
            } else if(element === "Yelabuga City"){
                document.getElementById(element).style.fill = document.getElementById("Yelabuzhsky District").style.fill;
            } else if(element === "Zainsk City"){
                document.getElementById(element).style.fill = document.getElementById("Zainsky District").style.fill;
            } else if(element === "Zelenodolsk City"){
                document.getElementById(element).style.fill = document.getElementById("Zelenodolsky District").style.fill;
            }

        })

    } else {

    my_list.forEach(function (element){
        
        
        let percent = ((data[element]["ethnics"][ethnic] * 100 )/data[element]["population"]).toFixed(2);
        if(percent >= 90 ){document.getElementById(element).style.fill= allColor[ethnic][7];}  
        else if(percent >= 70){document.getElementById(element).style.fill= allColor[ethnic][6];}
        else if(percent >= 50){document.getElementById(element).style.fill= allColor[ethnic][5];}
        else if(percent >= 35){document.getElementById(element).style.fill= allColor[ethnic][4];}
        else if(percent >= 20){document.getElementById(element).style.fill= allColor[ethnic][3];}
        else if(percent >= 10){document.getElementById(element).style.fill= allColor[ethnic][2];}
        else if(percent >= 3){document.getElementById(element).style.fill= allColor[ethnic][1];}
        
        else {document.getElementById(element).style.fill= allColor[ethnic][0];}

        if(element === "Aznakayevo City"){
            document.getElementById(element).style.fill = document.getElementById("Aznakayevsky District").style.fill;
        }        else if(element === "Bavly City"){
            document.getElementById(element).style.fill = document.getElementById("Bavlinsky District").style.fill;
        } else if(element === "Almetyevsk City"){
            document.getElementById(element).style.fill = document.getElementById("Almetyevsky District").style.fill;
        }         else if(element === "Bugulma City"){
            document.getElementById(element).style.fill = document.getElementById("Bugulminsky District").style.fill;
        } else if(element === "Buinsk City"){
            document.getElementById(element).style.fill = document.getElementById("Buinsky District").style.fill;
        } else if(element === "Chistopol City"){
            document.getElementById(element).style.fill = document.getElementById("Chistopolsky District").style.fill;
        }else if(element === "Chistopol City"){
            document.getElementById(element).style.fill = document.getElementById("Chistopolsky District").style.fill;
        }else if(element === "Leninogorsk City"){
            document.getElementById(element).style.fill = document.getElementById("Leninogorsky District").style.fill;
        }else if(element === "Nizhnekamsk City"){
            document.getElementById(element).style.fill = document.getElementById("Nizhnekamsky District").style.fill;
        }else if(element === "Nurlat City"){
            document.getElementById(element).style.fill = document.getElementById("Nurlatsky District").style.fill;
        }else if(element === "Yelabuga City"){
            document.getElementById(element).style.fill = document.getElementById("Yelabuzhsky District").style.fill;
        }else if(element === "Zainsk City"){
            document.getElementById(element).style.fill = document.getElementById("Zainsky District").style.fill;
        }else if(element === "Zelenodolsk City"){
            document.getElementById(element).style.fill = document.getElementById("Zelenodolsky District").style.fill;
        }


    })

     const legend = document.getElementById("legend");
     document.getElementById("numbers").style.visibility="visible";
     while(legend.firstChild){
        legend.firstChild.remove()
     }
     allColor[ethnic].forEach(element =>{
        
        const creation = document.createElement("div");
        
        creation.classList.add("legend_div");
        creation.style.backgroundColor=element;
        
        legend.appendChild(creation);
        console.log(legend)
        
     


     })

    }
    
}


    
    




function changeEthnic(ethnicGroup){
    ethnic = ethnicGroup;
    majority =  false;
    color();
}


async function noneRadio(){
    majority = false;
    ethnic = "None";
   const liste_blank = document.querySelectorAll(".region");
   document.getElementById("numbers").style.visibility="hidden";

   liste_blank.forEach((elem)=>{
        elem.style.fill = "white";
   })

   const legend = document.getElementById("legend");
    while(legend.firstChild){
        legend.firstChild.remove()
     }



}

function funcmajority(){
    ethnic = "nothing";
    majority = true;
    color()

       const legend = document.getElementById("legend");
    while(legend.firstChild){
        legend.firstChild.remove()
     }
     document.getElementById("numbers").style.visibility="hidden";

}