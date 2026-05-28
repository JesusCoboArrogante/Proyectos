function validarString(cadena, min, max){

	var res= false;

	if(min == 0 && max != null){
		if((isNaN(cadena) && cadena.length <= max) || cadena == "")
			res = true;		
	}

	if(min > 0 && max == null){
		if(isNaN(cadena) && cadena.length >= min)
			res = true;
	}

	if(min > 0 && max != null){
		if(isNaN(cadena) && cadena.length >= min && cadena.length <= max)
			res = true;
	}
	return res;
}

function validarDni(cadena){
    var res = false;
    var ultima = cadena.charAt(cadena.length-1).toUpperCase();
    var numeros = cadena.slice(0,8);
    numeros = parseInt(numeros);
    var resto = numeros % 23;
   const dni = ['T','R','W','A','G','M','Y','F','P','D','X','B','N','J','Z','S','Q','V','H','L','C','K','E',];
        if(dni[resto] == ultima ){
            res = true;
        }

        return res;
    }

function validarFecha(cadena){
    var res = false;
    
	var expresion = /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/(\d{4})$/
	if(expresion.test(cadena)){
    		res = true
	}

    var arregloFecha = cadena.split("/");
    var anio = arregloFecha[2];
    var mes = arregloFecha[1] - 1;
    var dia = arregloFecha[0];

    var fecha = new Date(anio, mes, dia).getTime();
    var  hoy = Date.now();

        if (hoy >= fecha && res) {
            res = true;
        }else{
            res = false
        }
    return res

}

function validarBotones(nombre){
	var array = document.getElementsByName(nombre);
	var ok = false;
	for(var i = 0; i < array.length ; i++){
		if(array[i].checked)
			ok = true;
	}
	return ok;
}


function validarArchivo(cadena){ 
    var res = false;

    var extension = cadena.slice(-4);

    var jpg = ".jpg";
    if (jpg == extension) {
        res = true
    }

        return res
}

function validarInteres(interes){
    var res = false;
	var lista = document.getElementById(interes)
	var contador = 0;

    for (var i = 0; i < lista.options.length; i++) {

        if (lista[i].selected) {
             contador++
        }
    }

    if(contador > 1){
            res = true
        }else{
            false
        }
    return res

}

  function validarProvincia(elemento){
       var res = false
    
       if (elemento.length != 5) {
             console.log("entrado")
            return res 
       }
       var cp = elemento.slice(0,2)
       var cod = parseInt(cp)
       console.log(cod)
       
    if (cod > 0 && cod  < 53){
        provincia(cod)
        return res = true
        
    }

 
    
}


function provincia(elemento){
        const provincias = [
  "Araba/Álava",       
  "Albacete",          
  "Alicante/Alacant",  
  "Almería",           
  "Ávila",             
  "Badajoz",           
  "Balears, Illes",    
  "Barcelona",         
  "Burgos",            
  "Cáceres",           
  "Cádiz",             
  "Castellón/Castelló",
  "Ciudad Real",       
  "Córdoba",           
  "Coruña, A",         
  "Cuenca",            
  "Girona",            
  "Granada",           
  "Guadalajara",       
  "Gipuzkoa",          
  "Huelva",            
  "Huesca",            
  "Jaén",              
  "León",              
  "Lleida",            
  "Rioja, La",         
  "Lugo",              
  "Madrid",            
  "Málaga",            
  "Murcia",            
  "Navarra",           
  "Ourense",           
  "Asturias",          
  "Palencia",          
  "Palmas, Las",       
  "Pontevedra",        
  "Salamanca",        
  "Santa Cruz de Tenerife",
  "Cantabria",        
  "Segovia",           
  "Sevilla",           
  "Soria",             
  "Tarragona",         
  "Teruel",            
  "Toledo",            
  "Valencia/València", 
  "Valladolid",        
  "Bizkaia",           
  "Zamora",            
  "Zaragoza",          
  "Ceuta",             
  "Melilla"            
];
   nombre = provincias[elemento -1];
   document.getElementById("provincia").value = nombre;

}

