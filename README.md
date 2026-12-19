# EcoAves, versión web

Catálogo, lecciones y juego sobre las aves de la Laguna de Sonso, en el Valle del Cauca.

**En línea:** https://cardel-trabajos-de-grado.github.io/C38-ecoaves-web/

| | |
|---|---|
| Trabajo de grado | EcoAves: un prototipo de aplicación móvil para la conservación de aves en la Laguna de Sonso |
| Autores | Anderson Calderón Guevara y Joan Manuel Calderón Gutiérrez |
| Director | Carlos Andrés Delgado Saavedra |
| Universidad y programa | Universidad del Valle, sede Tuluá. Ingeniería de Sistemas |
| Año | 2024 |
| Código original | [Aplicación móvil](https://github.com/cardel-trabajos-de-grado/C38-ecoavesapp-master) |

## Qué trae

- **Aves.** Dieciséis fichas con orden, familia, probabilidad de verla, lugar y estado de conservación.
- **Lecciones.** Seis lecciones con tres preguntas cada una. Cada acierto da diez puntos, y un cuestionario sin errores da el logro.
- **EcoHábitats.** Juego de memoria para unir seis aves con su ambiente. Cada pareja da cinco puntos.

## De dónde sale el contenido

La aplicación original guardaba las aves, las lecciones y las preguntas en su base de datos, que el repositorio no incluye. De los autores son los títulos de las seis lecciones, los seis ambientes del juego, las reglas de puntos y las descripciones del buitre de ciénaga, el pato colorado y el pato brasilero, con cambios pequeños de redacción y ortografía, y sin la comparación de tamaño del pato colorado. El nombre científico del pato colorado se corrigió a *Anas cyanoptera*.

Lo demás se escribió para esta página con estas fuentes:

- **Presencia, frecuencia, ambientes y amenaza en el Valle.** CVC y ASOYOTOCO (2007), *Plan de Manejo Ambiental Integral del Humedal Reserva Natural Laguna de Sonso*, anexo 9 y tabla de especies amenazadas. La probabilidad de ver cada ave resume el estatus de ese listado. La del buitre de ciénaga sale de la sección 7.3.2.4, que describe su disminución.
- **Ambientes que el listado no trae.** El del pato brasilero viene de la descripción de los autores, y el de la amazilia coliazul, del hábito general de la especie.
- **Amenaza en Colombia.** Resolución 1912 de 2017, citada en CVC (2018), *Plan de Manejo Ambiental del Complejo de Humedales del Alto Río Cauca Asociado a la Laguna de Sonso*, anexo 3.
- **Cambios en la laguna.** El mismo plan de 2007.

El rasgo general de cada especie y las otras cinco lecciones son divulgación y no citan una fuente por frase.

## Diferencias con la aplicación original

- **Imágenes.** Los dibujos son esquemas hechos para esta página y no sirven para identificar especies en campo. El original usaba fotografías.
- **Parejas del juego.** Las aves de cada ambiente se escogieron para esta página.
- **Cuentas.** No hay usuarios ni perfil. El avance queda en el navegador y se puede borrar.

## Cómo ejecutarla

```bash
python3 -m http.server -d sitio 8000
```

Las pruebas corren con Node 22: `node --test tests/ecoaves.test.js`.

## Licencia

Los repositorios originales no declaran licencia. Los derechos del trabajo son de sus autores.
