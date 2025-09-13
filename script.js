const produto = document.getElementById("produto");
const imgProduto = document.getElementById("img-produto")
const infoExtra = document.getElementById("info-extra")


// troca de imagem ao passar o mouse

imgProduto.addEventListener("mouseover", () => {
    imgProduto.src = "https://i0.wp.com/gameranx.com/wp-content/uploads/2022/06/Combat-gameplay-of-hollow-knight.jpg?fit=800%2C438&quality=89&ssl=1"
})
imgProduto.addEventListener("mouseout", () => {
    imgProduto.src = "https://images.squarespace-cdn.com/content/v1/606d4bb793879d12d807d4c8/1618988252161-50HJPZWN80NSUEDGDHMT/Hornet_banner_wide-1.jpg?format=2500w"
} )

produto.addEventListener("mouseover", () => {
    infoExtra.classList.add("mostrar")
    produto.classList.add("mudanca")
})
produto.addEventListener("mouseout", () => {
     infoExtra.classList.remove("mostrar")
    produto.classList.remove("mudanca")
})