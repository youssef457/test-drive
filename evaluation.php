<?php
mysql_connect("localhost","root");
mysql_select_db();
$nump=$_POST["numPermis"];
$mod=$_POST["mod"];
$sec=$_POST["sec"];
$cond=$_POST["cond"];
$conf=$_POST["conf"];
$req=mysql_query("select * from testeur where numPermis='$nump'");
if(mysql_num_rows($req)==0)die("Testeur non inscrit");
$req=mysql_query("select * from evaluation where numPermis='$nump' and idModele='$mod'");
if(mysql_num_rows($req)>0)die("Vous avez déjà testé ce modèle");
$req=mysql_query("insert into evaluation values('$nump','$mod',date('y-m-d h:i:s'),'$sec','$cond','$conf')");
if($req==true)die("enregistrée avec succès");
?>