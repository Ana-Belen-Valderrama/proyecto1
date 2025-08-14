//Generico para cualquier tipo de entidad
export const GuardarEnStorage = (clave, elemento) => {

        //Conseguir los elementos que ya tenemos en el localStorage
        let elementos = JSON.parse(localStorage.getItem(clave));

        console.log(elementos);

        //Comprobar si es un array
        if(Array.isArray(elementos)){
            //Añadir dentro del array un elemento nuevo
            elementos.push(elemento);

        }else {
            //Crear un array con el nuevo elemento
            elementos = [elemento];
        }

        //Guardar en el localStorage
        localStorage.setItem(clave, JSON.stringify(elementos)); //usar json para convertir mi objeto de elementos a un json string y poder guardar en la clave de peli.


        //Devolver objeto guardado
        return elemento;

    }
