// ===============================
// BOTONES
// ===============================

const inicio = document.getElementById("inicio");
const mensaje = document.getElementById("mensaje");
const final = document.getElementById("final");

const comenzar = document.getElementById("comenzar");
const continuar = document.getElementById("continuar");

const abrirCarta = document.getElementById("abrirCarta");
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");
const textoCarta = document.getElementById("textoCarta");
const mostrarInvitacion = document.getElementById("mostrarInvitacion");
const invitacion = document.getElementById("invitacion");


// Primera transición

comenzar.addEventListener("click", () => {

    inicio.classList.add("oculto");
    mensaje.classList.remove("oculto");

});

// Segunda transición
const cartaTexto = `Sé que hay experiencias que siempre has querido vivir, y desde hace mucho tiempo soñaba con poder regalarte una de ellas.

No voy a decirte todavía cuál es, porque quiero que la emoción de descubrirlo también haga parte de este regalo.

Solo prométeme que esa noche te dejarás sorprender, disfrutarás cada instante y guardarás este recuerdo con el mismo cariño con el que yo lo preparé para ti.

Pero antes de que llegue ese momento, quiero recordarte algo mucho más importante…

Nunca olvides que te amo con toda mi vida.

Eres la persona con la que quiero seguir escribiendo recuerdos, cumpliendo metas y construyendo todos esos sueños que tantas veces hemos imaginado.

Sé que no todas las etapas serán fáciles, pero también sé que, mientras caminemos juntos, podremos superar cada obstáculo que la vida ponga en nuestro camino.

Porque, al final, lo más bonito no es el destino…

Lo más bonito es saber que voy de tu mano.

Gracias por hacer mi vida más feliz, por creer en nosotros y por elegirme cada día.

Gracias por ser mi hogar, mi tranquilidad y la persona con la que quiero vivir momentos como este y muchos más, durante toda una vida.

Y recuerda una cosa...

Esta noche solo quiero verte sonreír.

Con todo mi amor,

Tu chaparrito ❤️`;

abrirCarta.addEventListener("click", ()=>{
    
    sobre.classList.add("oculto");

    carta.classList.remove("oculto");

    escribirCarta();

});

function escribirCarta(){

    let i=0;

    textoCarta.innerHTML="";

    const intervalo=setInterval(()=>{

        textoCarta.innerHTML+=cartaTexto.charAt(i);

        i++;

        if(i>=cartaTexto.length){

            clearInterval(intervalo);

        }

    },25);

}

continuar.addEventListener("click",()=>{

    mensaje.classList.add("oculto");

    final.classList.remove("oculto");

});

// ===============================
// PARTÍCULAS DORADAS
// ===============================

const particles = document.getElementById("particles");

function crearParticula() {

    const p = document.createElement("span");

    p.style.position = "absolute";

    p.style.width = Math.random() * 5 + 2 + "px";
    p.style.height = p.style.width;

    p.style.background = "#D4AF37";

    p.style.borderRadius = "50%";

    p.style.left = Math.random() * window.innerWidth + "px";

    p.style.top = window.innerHeight + "px";

    p.style.opacity = Math.random();

    p.style.boxShadow = "0 0 12px #D4AF37";

    particles.appendChild(p);

    const duracion = Math.random() * 6000 + 5000;

    p.animate(

        [

            {
                transform: "translateY(0px)",
                opacity: 0
            },

            {
                opacity: 1
            },

            {
                transform: `translateY(-${window.innerHeight+200}px)`,
                opacity:0
            }

        ],

        {

            duration: duracion,

            easing: "linear"

        }

    );

    setTimeout(() => {

        p.remove();

    }, duracion);

}

setInterval(crearParticula, 250);

mostrarInvitacion.addEventListener("click", () => {

    final.classList.add("oculto");

    invitacion.style.display = "flex";

});