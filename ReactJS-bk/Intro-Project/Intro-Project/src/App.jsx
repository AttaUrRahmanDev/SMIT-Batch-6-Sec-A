import "./App.css";
// import ProductCard from "./components/ProductCard"; // adjust path if not in /components
import { ProductCard } from "./components/ProductCard"; // adjust path if not in /components
import Welcome from "./components/Welcome";
import Navbar from "./components/Navbar";

function App() {
  const name = "Kamran";
  const price = 12;
  const isAdmin = false;
  const students = ["test1", "test2", "test3", "test4"];
  const isDark = false;
  function displayName() {
    return name;
  }

  const styles = {
    color: "white",
    backgroundColor: "black",
  };

  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 180000,
      category: "Mobile",
      image: "https://placehold.co/300x200?text=iPhone+15",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      price: 220000,
      category: "Mobile",
      image: "https://placehold.co/300x200?text=Samsung+S24",
    },
    {
      id: 3,
      name: "HP Pavilion Laptop",
      price: 150000,
      category: "Laptop",
      image: "https://placehold.co/300x200?text=HP+Pavilion",
    },
    {
      id: 4,
      name: "Dell XPS 15",
      price: 350000,
      category: "Laptop",
      image: "https://placehold.co/300x200?text=Dell+XPS",
    },
    {
      id: 5,
      name: "AirPods Pro",
      price: 65000,
      category: "Accessories",
      image: "https://placehold.co/300x200?text=AirPods",
    },
    {
      id: 6,
      name: "Sony Headphones",
      price: 45000,
      category: "Accessories",
      image: "https://placehold.co/300x200?text=Sony+Headphones",
    },
    {
      id: 7,
      name: "iPad Air",
      price: 190000,
      category: "Tablet",
      image: "https://placehold.co/300x200?text=iPad+Air",
    },
    {
      id: 8,
      name: "Apple Watch",
      price: 95000,
      category: "Smartwatch",
      image: "https://placehold.co/300x200?text=Apple+Watch",
    },
    {
      id: 9,
      name: "Logitech Mouse",
      price: 8500,
      category: "Accessories",
      image: "https://placehold.co/300x200?text=Logitech+Mouse",
    },
    {
      id: 10,
      name: "Mechanical Keyboard",
      price: 12000,
      category: "Accessories",
      image: "https://placehold.co/300x200?text=Keyboard",
    },
  ];

  return (
    <>
    <Navbar cartQuantity={100}/>






      <div className="flex flex-wrap justify-around gap-5">
        {/* insetad of return */}
        {products.map((item) => (
          <ProductCard data={item} key={item.id} />
        ))}
      </div>

     {[3,5,7,8,9,0,7].map((item,index)=>(
  <p key={index}>Hello{item}</p>
))}

      {/* <ProductCard 
      data={{
        title:"Wireless Headphones",
        description:"High quality wirless headphones with noise cancellation",
        price:"$555",
        availableStock:0,
      }}/> */}

      {/* <Welcome name="Waqas" message={"Hope You are doing well!"} /> */}

      {/* <Welcome name="Ali" message={"Hope You are doing well!"} />
      <Welcome name="Anas" message={"Hope You are doing well!"} /> */}

      {/* <h1 style={styles}>Wecome To {name}</h1>
      {price + 2}
      <p className="para" id="para">
        Your name is {displayName()}
      </p>
      <p>Your Role is {isAdmin ? "Admin" : "User"}</p>
      <ul>
        {students.map((stu) => (
          <li>{stu}</li>
        ))}
      </ul> */}

      {/* <Hero /> */}
      {/* <div className="border-2 mr-10 border-red-900  pb-10  text-6xl font-medium font-serif ">
        hello
      </div> */}
      {/* <div className="border flex  flex-col items-center justify-center gap-[10px] h-[500px] bg-[brown]"> */}
      {/* <div className="border flex flex-wrap justify-around items-center gap-[10px] h-[500px] bg-[brown]"> */}
      {/* <div
        className={`border ${isDark ? "bg-gray-800" : "bg-white"} grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4 xl:grid-cols-6 h-[500px] `}
      >
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
      </div> */}
    </>
  );
}

export default App;
