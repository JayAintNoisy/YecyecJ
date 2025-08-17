
import ProductCard from './component/ProductCard';


function App () {


const productData = [
  {
  id: 1,
  image: "/public/img/CMF Phone 2 Pro.jpg",
  productName: "CMF Phone 2 Pro",
  price:  15400,
  description: " The CMF Phone 2 Pro is a modular smartphone featuring a 6.77-inch AMOLED display, a MediaTek Dimensity 7300 Pro 5G processor, and a versatile camera system. It emphasizes a unique design with detachable screws and an accessory point for customization. The phone also boasts a large 5000mAh battery, 33W wired charging, and IP54 water and dust resistance. "
  
},
  {
  id: 2,
  image: "/public/img/Samsung Galaxy.jpg",
  productName: "Samsung Galaxy Z Flip 7",
  price:  13500,
  description: "The Samsung Galaxy Z Flip 7 is a compact, foldable smartphone featuring a 6.9-inch main display and a 4.1-inch cover screen, designed for seamless multitasking and enhanced usability."
  
},
  {
  id: 3,
  image: "/public/img/ASUS.jpg",
  productName: "ASUS Zenfone 12 Ultra",
  price:  15000,
  description: "Asus Zenfone 12 Ultra Android smartphone. Announced Feb 2025. Features 6.78″ display, Snapdragon 8 Elite chipset, 5500 mAh battery, 512 GB storage, 16 GB RAM, Corning Gorilla Glass Victus 2."
  
},
  {
  id: 4,
  image: "/public/img/VIVO.jpg",
  productName: "Vivo V50",
  price:  20000,
  description: "The vivo V50 5G is a smartphone that features ZEISS co-engineered 50MP + 50MP dual rear camera system and 50MP wide-angle selfie camera. It flaunts a 6.77-inch FHD+ AMOLED display with 4500nits of peak brightness and IP69 water resistance." 
  
},
  {
  id: 5,
  image: "/public/img/Iphone.jpg",
  productName: "Iphone 16 Pro",
  price:  90000,
  description: "Apple iPhone 16 Pro smartphone. Announced Sep 2024. Features 6.3″ display, Apple A18 Pro chipset, 3582 mAh battery, 1024 GB storage, 8 GB RAM, Ceramic Shield glass."
  
},
  {
  id: 6,
  image: "/public/img/OnePlus13.jpg",
  productName: "OnePlus",
  price:  15000,
  description: "The OnePlus 13 boasts a 6.82-inch LTPO AMOLED display with a 120 Hz refresh rate, powered by the Snapdragon 8 Elite processor. It features a triple 50MP rear camera setup with Hasselblad tuning, a 32MP front camera, and a substantial 6,000 mAh battery supporting 100 W wired and 50 W wireless charging." 
  
},

]
  
  return(
    <div className="container">
    {productData.map((product) => (

       <ProductCard
        key={product.id}
        image={product.image}
        productName={product.productName}
        price={product.price}
        description={product.description}
       />
       
      
    ))}
      </div> 
  )
}

export default App;



