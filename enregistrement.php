<?php
mysql_connect("localhost","root");
mysql_select_db("");
$numpermi=$_POST["numPermis"];
$nom=$_POST["nomPilote"];
$prenom=$_POST["prenomPilote"];
$genre=$_POST["Genre"];
$ville=$_POST["ville"];
$req=mysql_query("select * from testeur where numPermis='$numpermi'");
if(mysql_num_rows($req)>0)die("N° Permis existe déjà dans la base")
$req=mysql_query("insert into testeur values('$numpermi','$nom','$prenom','$genre','$ville')");
if($req==true) die("Enregistrement fait avec succès")
?>