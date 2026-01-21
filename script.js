// let product=[
//     {
//         productName:"Samsung Galaxy M56 5G Mobile (Black, 8GB RAM, 256GB Storage)| Segment's Slimmest | Gorilla Glass Victus+| 10 Bit HDR Video| 50MP Camera| AI | Vapour Cooling Chamber| Lag-Free Gaming| Without Charger",
//         productPrice:"₹24,998"

//     },
//     {
//           productName:" Iphone 15 pro  | Gorilla Glass Victus+| 10 Bit HDR Video| 50MP Camera| AI | Vapour Cooling Chamber| Lag-Free Gaming| Without Charger",
//           productPrice:"₹120,998"

//     },

//      {
//           productName:"Vivo v50 | Gorilla Glass Victus+| 10 Bit HDR Video| 50MP Camera| AI | Vapour Cooling Chamber| Lag-Free Gaming| Without Charger",
//           productPrice:"₹20,998"

//     },
//      {
//           productName:"Samsung s24 ultra 100x ultra zoom+ | Gorilla Glass Victus+| 10 Bit HDR Video| 50MP Camera| AI | Vapour Cooling Chamber| Lag-Free Gaming| Without Charger",
//           productPrice:"₹99,998"

//     }
// ]

let body = document.querySelector("body")

for(let i = 1 ; i <= 10; i++){

    

let card = document.createElement("div")
card.className = "card"
body.appendChild(card)

let cardimage = document.createElement("div")
cardimage.classList.add("cardimg")
card.appendChild(cardimage)

let image = document.createElement("img")
image.src="./images/imgi_231_61BTIyv+XdL.jpg"
image.style.width = "300px"
cardimage.appendChild(image)

let cardInfo = document.createElement("div")
cardInfo.className = "cardinfo"
card.appendChild(cardInfo)


let brandName = document.createElement("p")
brandName.className= "para"
brandName.textContent = "Samsung Galaxy M56 5G Mobile (Black, 8GB RAM, 256GB Storage)| Segment's Slimmest | Gorilla Glass Victus+| 10 Bit HDR Video| 50MP Camera| AI | Vapour Cooling Chamber| Lag-Free Gaming| Without Charger"
cardInfo.appendChild(brandName)


let sales = document.createElement("p")
sales.className="para1"
sales.textContent = "400+ bought in past month"
cardInfo.appendChild(sales)

let republic = document.createElement("div")
republic.className = "button"
republic.textContent = "Republic Day Deal"
cardInfo.appendChild(republic)


let Price = document.createElement("div")
Price.className = "price"
Price.innerHTML = "<p>₹24,998</p>"
cardInfo.appendChild(Price)

let date = document.createElement("p")
date.innerHTML = "FREE delivery <b>Thu, 29 Jan</b>"
cardInfo.appendChild(date)

let buttton = document.createElement("div")
buttton.className = "cardbutton"
buttton.textContent = "Add to cart"
cardInfo.appendChild(buttton)

}