// Cette fonction permet de vérifier si le paramètre x est composé uniquement par des lettres alphabétiques
function uniquementLettres(x)
{
	x=x.toUpperCase()
    var i=0
    while (x.charAt(i)>="A" && x.charAt(i)<="Z" && i<x.length) 
				i++

	return i == x.length
}

function verif1()
{	
	
	var resultat= true
	var numPermis = document.getElementById("numPermis").value   // pour récupérer la valeur du numéro du permis
	var nom = document.getElementById("nomPilote").value         // pour récupérer la valeur du nom du pilote
	var prenom = document.getElementById("prenomPilote").value   // pour récupérer la valeur du prenom du pilote
    ville=document.getElementById("ville").selectedIndex
    //  compléter la suite de cette fonction ....
	
	
	var nb1=numPermis.substr(0,2)
	var nb2=numPermis.substr(3)
	
	if(numPermis.indexOf('/')!=2  || isNaN(nb1)  || isNaN(nb2) || nb1.length!=2 || nb2.length!=5)	
	{
		resultat = false
		alert("Le numéro du permis n'est pas conforme")
	}	
	else if ( nom.length <3 || nom.length>20 || !uniquementLettres(nom))
			{
			resultat = false
			alert("Le nom doit avoir de 3 à 20 lettres")
			}
	
	else if ( prenom.length <3 || prenom.length>20 || !uniquementLettres(prenom))
	{
	resultat = false
		alert("Le prénom doit avoir  de 3 à 20 lettres")
	}
	else if(!(document.getElementById("radF").checked || document.getElementById("radM").checked))
		{
			resultat = false
			alert("Spécifier le genre du pilote!")
		}
    else if(ville==0)
		{
			resultat = false
			alert("La sélection d’une ville est obligatoire!")
		}		
	return resultat
}
 function verif2(){
    var resultat= true
	numPermis = document.getElementById("numPermis").value   
	sec = document.getElementById("sec").value      
    cond = document.getElementById("cond").value     
    conf = document.getElementById("conf").value     
    nepasrobot=document.getElementById("nepasrobot").isChecked
    mod=document.getElementById("mod").selectedIndex
	
	var nb1=numPermis.substr(0,2)
	var nb2=numPermis.substr(3)
	
	if(numPermis.indexOf('/')!=2  || isNaN(nb1)  || isNaN(nb2) || nb1.length!=2 || nb2.length!=5)	
	{
		resultat = false
		alert("Le numéro du permis n'est pas conforme")
	}	
	else if(!(isNaN(sec) && ("1"<=sec && sec<=5))){
        resultat = false
		alert("Le numéro du securite")
    }
    else if(!(isNaN(cond) && ("1"<=cond && cond<=5))){
        resultat = false
		alert("Le numéro du conduite")
    }
    else if(!(isNaN(conf) && ("1"<=conf && conf<=5))){
        resultat = false
		alert("Le numéro du confort")
    }
	else if(!(document.getElementById("nepasrobot").checked))
		{
			resultat = false
			alert("tu est robot")
		}
    else if(mod==0)
		{
			resultat = false
			alert("La sélection d’une modele est obligatoire!")
		}		
	return resultat
}