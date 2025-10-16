const produtos=document.querySelector(".produtos")
const nome=["Perfume 1", "Perfume 2" ,"Perfume 3", "Perfume 4", "Perfume 5" ,"Perfume 6"]
const imagem=["Perfume 1.webp", "Perfume 2.jpg" ,"Perfume 3.webp", "Perfume 4.webp", "Perfume 5.avif" ,"Perfume 6.webp"]
const preco= ["20,00","50,00","80,00","40,00","60,00","70,00"]

for(let i=0; i<nome.length;i++){
    produtos.innerHTML +=  
    `
        <div class="caixa2">
            <img width="150px" height="200px" src="${imagem[i]}" alt="">
            <p class="oferta">OFERTA DO DIA</p>
            <p>${nome[i]}</p>
            <h3>${preco[i]}</h3>
            <div class="full">
                <p class="gratis">Chegará grátis amanhã</p>
                <img src="full.png" alt="">
            </div>
        </div>
    `
}