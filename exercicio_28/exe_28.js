// 28. Crie um relógio digital que atualiza a cada segundo.

        function atualizarRelogio() {
            const agora = new Date();
            
            // Obtém horas, minutos e segundos
            let h = agora.getHours();
            let m = agora.getMinutes();
            let s = agora.getSeconds();

            // Adiciona um zero à esquerda se o número for menor que 10
            h = h < 10 ? "0" + h : h;
            m = m < 10 ? "0" + m : m;
            s = s < 10 ? "0" + s : s;
            const tempoTexto = h + ":" + m + ":" + s;

            // Atualiza o conteúdo da div no HTML
            document.getElementById("relogio").innerText = tempoTexto;
        }

        // Executa a função a cada 1000 milissegundos (1 segundo)
        setInterval(atualizarRelogio, 1000);

        // Chama a função imediatamente para não esperar 1 segundo no carregamento
        atualizarRelogio();