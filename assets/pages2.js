(function(){
var pg=document.body.dataset.page,$=function(s){return document.querySelector(s)},W="https://wa.me/5511959770212?text=";
var C=[["Pistolas de Pintura","pistolas-de-pintura","Linha VD: VD-19, VD-22, VD-201, VD-250, VD-61, JV-10|HVLP: MP-201, MP-260, MP-350, MP-560, MP-570, MP-600 Plus, MP-610, MP-700 Plus|LVLP: MP-410|Gravidade: MP-2010, MP-2011, MP-269, MP-791|Sucção: CP-10, MP-410 S, MP-781, MP-741|Tanque: CP-10 T, K-591, MP-410 T|Ar direto: MP-21|Retoque: MP-105|Emborrachamento: MP-18|Textura: MP-2000|Pulverizadora elétrica: COMP-4, COMP-6|Spray"],
["Aerógrafos","aerografos","MP-1001|MP-1002|MP-1003|MP-1004|MP-1005"],["Compressores","compressores","COMP-1|COMP-2|COMP-3|COMP-5"],
["Cabines de Pintura","cabines-de-pintura","CAB-CT|CABMP-1|Aerografia CABMP-2|Mini Cabine CABMP-3"],["Tanques de Pressão","tanques-de-pressao","Manual|Pneumático|TPMP-10-CH|TPMP-2P"],
["Lixadeiras","lixadeiras","LXMP-3000|LXMP-5|LXMP-700"],["Acessórios","acessorios","Mangueira de borracha 5/16\"|Mangueira nailon|Manômetro horizontal|Oleador OP-1|WIMLED"],
["Pulverizador e Bicos de Limpeza","pulverizador-e-bicos-de-limpeza","BLMP-1|BLMP-2|BLMP-2L|BLMP-3|PVMP-1|PVMP-2"],["Filtros Regulador e Lubrificador","filtros-regulador-e-lubrificador","FRLMP-4|FRLMP-5|FRMP-4|FRMP-5|FRMP-6"],
["Canecas","canecas","Alumínio 600 ml|Plástica|Plástica UV|Caneca SPW"],["EPIs","epis","Máscara PFF1|Respirador MASTT 2401|Respirador duplo MASTT 2402"],
["Kits","kits","Engate rápido|Abraçadeiras|Guarnição|Espigão fixo|União giratória 5/16\"|Pinos de engate rápido"],["Linha Imobiliária","linha-imobiliaria","Aspirador de pó MP-506|CW-10 Airless|Misturador MP-207"],
["Linha Uso Diário","linha-uso-diario","Discos e rolos de lixa cerâmicos|Fitas multiuso e de polietileno|Filmes plásticos|Tacos de lixamento|Peneira filtradora de tinta"]];
if(pg==="produtos"){
$("#cats").innerHTML=C.map(function(c){var ct=(window.CATS||[]).filter(function(x){return x.s===c[1]})[0],it=c[2].split("|");
return '<article class="prod rv"><div class="ph">'+(ct?'<img src="'+ct.i+'" alt="'+c[0]+'" loading="lazy">':'')+'</div><h3>'+c[0]+'</h3><p>'+it.length+' itens</p><details><summary>Ver modelos</summary><ul class="mods"><li>'+it.join("</li><li>")+'</li></ul></details><a class="btn sm ghost" href="https://www.wimpel.com.br/produtos/'+c[1]+'" target="_blank" rel="noopener">Ver no site</a> <a class="btn sm" href="'+W+encodeURIComponent("Olá! Quero um orçamento de "+c[0])+'" target="_blank" rel="noopener">Orçamento</a></article>'}).join("");
$("#find").addEventListener("input",function(e){var v=e.target.value.toLowerCase();document.querySelectorAll("#cats .prod").forEach(function(a){a.hidden=a.textContent.toLowerCase().indexOf(v)<0})})}
if(pg==="assistencia"){var U="Acre,Alagoas,Amapá,Amazonas,Bahia,Ceará,Distrito Federal,Espírito Santo,Goiás,Maranhão,Mato Grosso,Mato Grosso do Sul,Minas Gerais,Pará,Paraíba,Paraná,Pernambuco,Piauí,Rio de Janeiro,Rio Grande do Norte,Rio Grande do Sul,Rondônia,Roraima,Santa Catarina,São Paulo,Sergipe,Tocantins".split(",");
$("#uf").innerHTML+=U.map(function(u){return '<option>'+u+'</option>'}).join("");
$("#uf").addEventListener("change",function(e){var u=e.target.value;$("#res").innerHTML=u?'<article class="feat"><h3>'+u+'</h3><p>Veja a assistência autorizada mais próxima na lista oficial por estado ou fale com o departamento técnico: tecnica@wimpel.com.br, (11) 2023-6299.</p><p><a class="btn sm" href="https://www.wimpel.com.br/assistencia-tecnica" target="_blank" rel="noopener">Abrir lista oficial</a></p></article>':""})}
if(pg==="contato"){$("#cf").addEventListener("submit",function(e){e.preventDefault();window.open(W+encodeURIComponent("Olá! Sou "+$("#nm").value+". "+$("#ms").value),"_blank")})}
})();
