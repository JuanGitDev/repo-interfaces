/**
 * LÓGICA DEL JUEGO 'EMPAREJADOS'
 * Utiliza jQuery UI para Draggable y Droppable.
 */

$(document).ready(function() {
    let score = 0;           // Marcador actual
    let timeLeft = 8;        // Tiempo inicial (8 segundos)
    let mistakes = 0;        // Contador de errores para la victoria perfecta
    let matchedItems = 0;    // Cuántos pares se han completado con éxito
    let isGameActive = true; // Control de estado del juego

    // 1. INICIALIZACIÓN DE ELEMENTOS ARRASTRABLES (DRAGGABLES)
    $(".drag-item").draggable({
        revert: "invalid", // Si no se suelta en una caja válida, vuelve a su posición original
        containment: "document",
        cursor: "move",
        // Evitar arrastrar si el juego ha terminado
        start: function() {
            return isGameActive;
        }
    });

    // 2. INICIALIZACIÓN DE ZONAS DE SOLTADO (DROPPABLES)
    $(".drop-box").droppable({
        accept: ".drag-item", // Acepta cualquier item de color
        hoverClass: "ui-droppable-hover",
        drop: function(event, ui) {
            const targetColor = $(this).data("color");
            const draggedColor = ui.draggable.data("color");

            // Comprobación de acierto
            if (targetColor === draggedColor) {
                // --- LÓGICA DE ACIERTO ---
                score++;
                matchedItems++;
                updateUI();

                // El elemento acertado desaparece de la pantalla como pide la práctica
                ui.draggable.fadeOut(300, function() {
                    $(this).remove();
                });

                // Deshabilitamos esta caja para que no se suelten más cosas en ella
                $(this).droppable("disable");
                $(this).removeClass("bg-secondary-subtle")
                       .addClass("bg-success text-white border-0 shadow")
                       .html("<p class='m-0 fw-bold'>✓ ¡LOGRADO!</p>");

                // Verificar si se han completado todas las parejas (3)
                if (matchedItems === 3) {
                    processGameEnd(true);
                }
            } else {
                // --- LÓGICA DE ERROR ---
                score--;
                mistakes++;
                updateUI();

                // Feedback visual de error en el marcador
                $("#score").addClass("text-danger").delay(500).queue(function(next){
                    $(this).removeClass("text-danger");
                    next();
                });
                
                // El elemento vuelve a su sitio automáticamente por el revert: "invalid"
            }
        }
    });

    // 3. CRONÓMETRO (Cuenta atrás de 8 segundos)
    const gameTimer = setInterval(function() {
        if (!isGameActive) {
            clearInterval(gameTimer);
            return;
        }

        timeLeft--;
        $("#time").text(timeLeft);

        // Cambio de color visual cuando queda poco tiempo
        if (timeLeft <= 3) {
            $("#timer-container").removeClass("bg-success").addClass("bg-danger");
        }

        // Si el tiempo llega a 0, el jugador pierde
        if (timeLeft <= 0) {
            processGameEnd(false);
        }
    }, 1000);

    /**
     * Actualiza el marcador en el HTML
     */
    function updateUI() {
        $("#score").text(score);
    }

    /**
     * Procesa el final del juego (Ganar o Perder)
     * @param {boolean} allMatched - Si se han emparejado todos los elementos
     */
    function processGameEnd(allMatched) {
        isGameActive = false;
        clearInterval(gameTimer);

        if (allMatched) {
            // Condición especial de victoria: Marcador 3 y sin errores previos
            if (mistakes === 0 && score === 3) {
                alert("¡HAS GANADO!\nFelicidades, lo has conseguido a la primera.");
            } else {
                alert("JUEGO TERMINADO\nHas completado los pares, pero cometiste " + mistakes + " error(es). No obtienes la victoria perfecta.");
            }
        } else {
            alert("HAS PERDIDO\nSe ha agotado el tiempo.");
        }

        // Reiniciar el juego tras el mensaje
        location.reload();
    }
});
