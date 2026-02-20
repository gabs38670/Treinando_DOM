// 22. Verifique o tamanho da janela do navegador e exiba "Mobile" ou "Desktop" no console.

window.addEventListener('resize', () => {
    const largura = window.innerWidth;
    
    if (largura < 480) {
        console.log("mobile");
    }else if(largura < 768){
        console.log("tablet");
    }
     else {
        console.log("Desktop");
    }
});