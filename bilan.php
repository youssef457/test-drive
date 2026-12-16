<?php
mysql_connect("localhost","root","");
mysql_select_db("TestDrive");
$req=mysql_query("select libelle, avg(securite), avg(conduite), avg(confort), count(*) 
                  from modeleVoiture m, evaluation e 
                  where m.idModele=e.idModele and year(dateTest)=year(now()) 
                  group by libelle") or die(mysql_error());
echo("<table border='1'>
        <tr>
            <th>Modèle</th>
            <th>Sécurité</th>
            <th>Conduite</th>
            <th>Confort</th>
            <th>Nbr tests</th>
        </tr>");
while($t=mysql_fetch_array($req)){
    echo("<tr>
            <td>".$t[0]."</td>
            <td>".$t[1]."</td>
            <td>".$t[2]."</td>
            <td>".$t[3]."</td>
            <td>".$t[4]."</td>
          </tr>");
}
echo("</table>");
?>
