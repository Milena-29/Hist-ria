function parte1() {
    var html = "";
    html += "<br>";
    html += "<img src='cabin-in-the-woods-snow.gif'>";
    html += "<p class='p'>A neve fofa crepita sob os seus pés enquanto você e seus amigos abrem caminho pela floresta gelada. Ao longe, uma luz fraca vinda de uma janela cintila, revelando o contorno sombrio da cabana.</p>";
    html += "<div class='linha'>";
    html += "<button onclick='parte2()' class='button'>Entrar na cabana</button>";
    html += "<button onclick='parte3()' class='button'>Dar a volta na floresta</button>";
    html += "</div>";
    $("#conteudo").html(html);
}

function parte2() {
    var html = "";
    html += "<br>";
    html += "<img src='fire-place-cozy.gif'>";
    html += "<p class='p'>Ao empurrar a porta, um rangido agudo ecoa pelo ambiente. A sala principal da cabana está quase em escuridão total, exceto pela luz que entra pelas janelas e pela lareira. De repente, um som baixo e indistinto de algo arrastando no chão vem do andar de baixo, quebrando o silêncio e fazendo o seu coração disparar. O que será que é?</p>";
    html += "<div class='linha'>";
    html += "<button onclick='parte4()' class='button'>Descer ao porão</button>";
    html += "<button onclick='parte5()' class='button'>Subir as escadas</button>";
    html += "</div>";
    $("#conteudo").html(html);
}

function parte3() {
    var html = "";
    html += "<br>";
    html += "<img src='winter-mountains-cozy-house-wallpaper-usagif.gif'>";
    html += "<p class='p'>A decisão de evitar a cabana os leva mais fundo na densa floresta, onde a luz da lua mal consegue penetrar entre as árvores. O vento frio sopra, levando consigo um som perturbador: passos abafados que parecem ecoar atrás de você, não importa a direção em que você e seus amigos se virem. A sensação de estarem sendo observados se torna insuportável.</p>";
    html += "<div class='linha'>";
    html += "<button onclick='parte6()' class='button'>Correr!!!</button>";
    html += "<button onclick='parte7()' class='button'>Esconder-se!!</button>";
    html += "</div>";
    $("#conteudo").html(html);
}

function parte4() {
    var html = "";
    html += "<br>";
    html += "<img src='flickering-light-jennifer-lawrence.gif'>";
    html += "<p class='p'>Descendo a escada que range, o porão revela um ambiente escuro e frio. Paredes de pedra úmida escorrem, e o ar está pesado. No canto do cômodo, uma caixa de madeira escura, coberta de poeira e com um cadeado antigo e enferrujado, chama a sua atenção. Ela parece estar lá há anos, esperando para ser aberta.</p>";
    html += "<div class='linha'>";
    html += "<button onclick='parte8()' class='button'>Abrir a caixa</button>";
    html += "<button onclick='parte9()' class='button'>Ignorar a caixa</button>";
    html += "</div>";
    $("#conteudo").html(html);
}

function parte5() {
    var html = "";
    html += "<br>";
    html += "<img src='room-pixel.gif'>";
    html += "<p class='p'>O último degrau da escada de madeira range sob o seu peso. A luz da lua inunda o quarto, iluminando a mobília coberta por lençóis brancos. Sobre a escrivaninha, um pequeno diário antigo, com a capa de couro puído, repousa aberto, como se estivesse esperando por você.</p>";
    html += "<div class='linha'>";
    html += "<button onclick='parte10()' class='button'>Ler o diário</button>";
    html += "<button onclick='parte11()' class='button'>Ignorar o diário</button>";
    html += "</div>";
    $("#conteudo").html(html);
}

function parte6() {
    var html = "";
    html += "<br>";
    html += "<img src='running-the-turning.gif'>";
    html += "<p class='p'>A adrenalina correndo nas suas veias o impulsiona a correr o mais rápido que pode. Você pisa com força na neve, tentando ignorar os sons que o perseguem. Mas, sem ver, seus pés ficam presos em uma corda oculta. Você se desequilibra e cai em uma armadilha cavada no solo, escorregando e se machucando. Não há escapatória.</p>";
    botaoRecomecar(html);
}

function parte7() {
    var html = "";
    html += "<br>";
    html += "<img src='ocultarse-iria.gif'>";
    html += "<p class='p'>Você se esconde. Caramba, o que será que era aquilo? Seus amigos estão bem? Onde será que eles foram? Espere, o que é isso no seu ombro?!!!!</p>";
    botaoRecomecar(html);
}

function parte8() {
    var html = "";
    html += "<br>";
    html += "<img src='jimmy-kerast-monsrterboxgif.gif'>";
    html += "<p class='p'>Ops, parece que abrir a caixa em um PORÃO com barulhos estranhos não foi a melhor ideia!!</p>";
    botaoRecomecar(html);
}

function parte9() {
    var html = "";
    html += "<br>";
    html += "<img src='in-a-hurry-leaving-the-house.gif'>";
    html += "<p class='p'>Você ignora a caixa e sobe os degraus aos tropeços, os barulhos do andar de baixo ficando para trás. Quando você chega ao andar de cima, a porta da frente, antes emperrada, está entreaberta, convidando-o para a liberdade. Você a empurra e corre para a floresta, o ar fresco enchendo seus pulmões. Você sobreviveu!</p>";
    botaoRecomecar(html);
}

function parte10() {
    var html = "";
    html += "<br>";
    html += "<img src='book-school.gif'>";
    html += "<p class='p'>A curiosidade fala mais alto. Você folheia as páginas amareladas do diário, a letra quase ilegível. As palavras contam uma história de rituais macabros e antigos mistérios que envolviam a cabana. Você descobre que a sua presença ativou algo que estava adormecido há muito tempo e que você não deveria ter lido nada daquilo.</p>";
    botaoRecomecar(html);
}

function parte11() {
    var html = "";
    html += "<br>";
    html += "<img src='horror-shudder.gif'>";
    html += "<p class='p'>Você decide que a curiosidade não vale a pena. Ao se virar para ir embora, uma sombra massiva se ergue de trás da parede, a criatura estava adormecida, esperando por você. Ela ruge, e a cabana treme. É tarde demais. Não há escapatória.</p>";
    botaoRecomecar(html);
}

function botaoRecomecar(html) {
    html += "<div class='linha'>";
    html += "<button onclick='parte1()' class='button'>Recomeçar</button>";
    html += "</div>";
    $("#conteudo").html(html);
}
