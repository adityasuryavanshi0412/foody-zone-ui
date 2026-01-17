import { useState } from "react";
import { useEffect } from "react";
import { createContext } from "react";

export const DataContext = createContext();

const DataProvider = ({ children }) => {
  const [foodData, setFoodData] = useState([]);
  const [prevData, setprevData] = useState([]);

  useEffect(() => {
    const allData = [
      {
        name: "Boiled Egg",
        price: 10,
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        image: "/images/egg.png",
        type: "breakfast",
      },
      {
        name: "RAMEN",
        price: 25,
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        image: "/images/ramen.png",
        type: "lunch",
      },
      {
        name: "GRILLED CHICKEN",
        price: 45,
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        image: "/images/chicken.png",
        type: "dinner",
      },
      {
        name: "CAKE",
        price: 18,
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        image: "/images/cake.png",
        type: "breakfast",
      },
      {
        name: "BURGER",
        price: 23,
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        image: "/images/burger.png",
        type: "lunch",
      },
      {
        name: "PANCAKE",
        price: 25,
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        image: "/images/pancake.png",
        type: "dinner",
      },
    ];

    localStorage.clear();
    localStorage.setItem("allData", JSON.stringify(allData));
    const Data = JSON.parse(localStorage.getItem("allData"));
    setFoodData(Data);
    setprevData(Data);
  }, []);

  return (
    <>
      <DataContext.Provider value={{ foodData, setFoodData,prevData,setprevData}}>
        {children}
      </DataContext.Provider>
    </>
  );
};

export default DataProvider;
