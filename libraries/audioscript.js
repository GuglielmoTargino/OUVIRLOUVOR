const playlist = [
                     "2009-lovers-carvings-bibio.mp3",
                    "FILE000020261213.mp3",
                     "2009-lovers-carvings-bibioCopia.mp3",
                     "FILE000020261213Copia.mp3"
            
                     ];

                         let atual = 0;

                        const audio = document.getElementById("musica");
                        const status = document.getElementById("status");

                         audio.addEventListener("ended", function() {

                     atual++;

                   if (atual < playlist.length) {

                  audio.src = playlist[atual];
                 audio.load();

                 status.textContent = "Faixa " + (atual + 1);

                 audio.play().catch(erro => {
                    console.log("Erro ao reproduzir:", erro);
                  });

                     } else {
                status.textContent = "Playlist finalizada!";
                    }

                 });

                 audio.addEventListener("error", function() {
                     console.log("Erro ao carregar:", playlist[atual]);
                 });

             function trocarMusica() {

             audio.src = playlist[atual];

                status.textContent = "Faixa " + (atual + 1);

                audio.play().catch(erro => {
                   console.log("Erro:", erro);
                 });
                 }

             function proxima() {

                if (atual < playlist.length - 1) {
                    atual++;
                    trocarMusica();
                }
             }

             function anterior() {

                if (atual > 0) {
                    atual--;
                    trocarMusica();
                    }
                }