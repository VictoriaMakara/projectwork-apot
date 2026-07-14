//Attende il completamento del caricamento dell'intero documento HTML
//Solo dopo questa fase sarà possibile selezionare correttamente gli elementi della pagina
document.addEventListener("DOMContentLoaded", function () {

    //SELEZIONE DEGLI ELEMENTI DELLA PAGINA
 
    const hamburger = document.getElementById("hamburger"); //Recupera il pulsante del menu hamburger
    const navMenu = document.querySelector(".nav-menu"); // Recupera il menu di navigazione
    const links = document.querySelectorAll(".nav-menu a");  // Recupera tutti i collegamenti presenti all'interno del menu

    // Verifica che gli elementi principali siano presenti nella pagina
    // In caso contrario interrompe l'esecuzione dello script
    if (!hamburger || !navMenu) {
        return;
    }

    // FUNCTION DI APERTURA E CHIUSURA DEL MENU

    // Questa function gestisce l'apertura e la chiusura
    // del menu nella versione mobile.
    function gestisciMenu() {
        const menuAttivo = navMenu.classList.contains("active"); //Controlla se il menu è già aperto
        //Se il menu è aperto lo chiude,
        // altrimenti lo rende visibile
        navMenu.classList.toggle("active");
    }
    // FUNCTION DI CHIUSURA DEL MENU

    //Riporta il menu nello stato iniziale.
    function chiudiMenu() {
        navMenu.classList.remove("active");
    }

    //CLICK SUL PULSANTE HAMBURGER

    // Quando l'utente clicca sul pulsante hamburger,
    // viene richiamata la funzione che apre o chiude il menu
    hamburger.addEventListener("click", function () {
        gestisciMenu();
    });

    //CLICK SUI LINK DEL MENU

    // Per ogni collegamento viene registrato un evento
    links.forEach(function (link) {
        link.addEventListener("click", function () {       // Quando viene selezionata una voce del menu...
            chiudiMenu();  // ...il menu viene automaticamente chiuso
        });
    });
});