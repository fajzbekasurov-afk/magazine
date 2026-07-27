import { useState } from "react";
import "./App.css"


const products = [
  {
    id: 1,
    name: "Хлеб", 
    price: 3000,
    image: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/436/981/940/929/152/100074730509b0.jpeg", 
  },
{
    id: 2,
    name: "Кола",
    price: 20000,
    image: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/-65/998/308/910/262/320/100061384369b0.jpg", 
  },
{
    id: 3,
    name: "Фанта",
    price: 15000,
    image: "https://ir.ozone.ru/s3/multimedia-s/6331941412.jpg", 
  },
{
    id: 4,
    name: "Сендвич с тунцом",
    price: 10000,
    image: "https://shefburger.ru/components/com_jshopping/files/img_products/thumb_tunets.jpg", 
  },
{
    id: 5,
    name: "Сахар 1 кг",
    price: 5000,
    image: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/147/137/319/391/125/6/100074664564b0.jpg", 
  },
{
    id: 6,
    name: "Чипсы",
    price: 20000,
    image: "https://ir.ozone.ru/s3/multimedia-1-y/9092864626.jpg", 
  },
];



export default function App() {  

 const [cart, setCart] = useState({});
  const addToCart = (id) => {
     setCart((prev) => ({ ...prev, [id]: 1 }));
  }
const increment = (id) => {
  setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
}
const decrement = (id) => {
    setCart((prev) => {
      const currentQty = prev[id] || 0;
      if (currentQty <= 1) {
        const newCart = { ...prev };
        delete newCart[id]; 
        return newCart;
      }
      return { ...prev, [id]: currentQty - 1 };
    })
}
 const totalSum = products.reduce((sum, product) => {
    const qty = cart[product.id] || 0;
    return sum + product.price * qty;
  }, 0);
 return (
    <div className="container">
      <h1>Magazine</h1>
      <div className="products">
        {products.map((product) => {
          const qty = cart[product.id] || 0;
          return (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price} сумм</p>
              {qty === 0 ? (
                <button onClick={() => addToCart(product.id)}>в корзину</button>
              ) : (
                <div className="quantity-controls">
                  <button onClick={() => decrement(product.id)}>-</button>
                  <span className="qty-number">{qty}</span>
                  <button onClick={() => increment(product.id)}>+</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {totalSum > 0 && (
        <div className="total-sum">
          Сумма: {totalSum} сумм
        </div>
      )}
    </div>
  );








































































































}






