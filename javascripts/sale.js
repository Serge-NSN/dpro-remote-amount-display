const products =[
  { id:1,
    name :"Original Blend 200g",
    price:500
 },
  { id:2,
    name :"Original Blend 500g",
    price:900
  },
   { id:3,
  name :"Special Blend 200g",
  price:700
},
  { id:4,
    name :"Special Blend 500g",
  price:1200}
  
]


const itemidElement = document.getElementById("product");
const numberElement = document.getElementById("number");
let purchases = [];

function add() {
  const itemid = parseInt(itemidElement.value);
  const number = parseInt(numberElement.value);
  let purchase = {
    price: itemid,
    number: number,
  };  
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === itemid) {
      purchase.price = products[i].price;
    }

  }
  let newPurchase = true; //--1

  purchases.forEach((item) => { //--2
    if (item.price === purchase.price) {
      newPurchase = false;
    }
  })

  if (purchases.length < 1 || newPurchase) { //--3
    purchases.push(purchase);
  } else {
    for (let i = 0; i < purchases.length; i++) {
      if (purchases[i].price === purchase.price) {
        purchases[i].number += purchase.number;
      }
    }
  }
  window.alert(`${display()}\n subtotal ${subtotal()}yen`);
}

function display() {
  return purchases.map(purchase => {
    
    const product = products.find(p => p.price === purchase.price);
    const name = product ? product.name : "Unknown Product";
    return `${name} ${purchase.price}yen: ${purchase.number}items`;
  }).join("\n");
}

function subtotal() {
  return purchases.reduce((prev, purchase) => {
    return prev + purchase.price * purchase.number
  }, 0);
}
function calc() {
  const sum = subtotal();
  const postage = calcPostageFromPurchase(sum);
  
  window.alert(`${display()}\n Subtotal Is ${sum}Yen, shipping cost is${postage}Yen. The total is${sum + postage}Yen.`);
  purchases = [];
  itemidElement.value = "";
  numberElement.value = "";
}

function calcPostageFromPurchase(sum) {
  if (sum == 0 || sum >= 3000) {
    return 0;
  } else if (sum < 2000) {
    return 500;
  } else {
    return 250;
  }
}