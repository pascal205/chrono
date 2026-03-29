let h = document.getElementById("heure");
let m = document.getElementById("min");
let s = document.getElementById("sec");
let compteur;
let isRunning = false;

function appart() {
    document.getElementById("pause").classList.remove('disabled');
}
function dispart() {
    document.getElementById("pause").classList.toggle('disabled');
}

function start() {
    isRunning = true;
    appart()
    if (compteur == null) {
         s.textContent++;
            if (s.textContent.length <2) {
                s.textContent = '0' + s.textContent++;
            }
        compteur = setInterval(() => {
            s.textContent++;
            if (s.textContent.length <2) {
                s.textContent = '0' + s.textContent++;
            }
            if (s.textContent>59) {
                s.textContent = 0;
                m.textContent++;
                if (m.textContent.length <2) {
                    m.textContent = '0' + m.textContent++;
                }
                console.log(m.textContent);
            }
            if (m.textContent>59) {
                m.textContent = 0;
                h.textContent++;
                if (h.textContent.length <2) {
                    h.textContent = '0' + h.textContent++;
                }
                console.log(h.textContent);
            }
    }, 1000);
    }else{
        return;
    }
}

function resume() {
    document.getElementById("pause").textContent = isRunning ? 'continuer' : 'pause' 
    if (isRunning) {
        isRunning = false;
        clearInterval(compteur);
        compteur = null;
    }else{
        start();
    }
}

function reinit() {
    document.getElementById("pause").textContent = 'pause';
    dispart();
    clearInterval(compteur);
    compteur = null;
    h.textContent = '0' + 0;
    m.textContent = '0' + 0;
    s.textContent ='0' + 0;
    isRunning = false;
}