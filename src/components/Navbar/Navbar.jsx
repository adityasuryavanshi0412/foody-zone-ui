import { useContext, useState } from "react";
import "./Navbar.css";
import { DataContext } from "../../Data/DataProvider";

const Navbar = () => {
  const { foodData, setFoodData, prevData } = useContext(DataContext);
  const [inputValue, setInputValue] = useState("");

  const inputSearch = (e) => {
    setInputValue(e.target.value);
    if (e.target.value == "") {
      setFoodData(prevData);
      return;
    }
    const findData = foodData.filter((item) =>
      item.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    // console.log(findData);
    if (findData) {
      setFoodData(findData);
    }
  };

  const filterType = (type) => {
    if (type == "all") {
      setFoodData(prevData);
    } else {
      const typeData = prevData.filter(
        (item) => item.type.toLowerCase() == type.toLowerCase()
      );
      setFoodData(typeData);
    }
  };

  return (
    <div className="navBar">
      <div className="topNav">
        <div className="leftNav">
          <img src="logo.svg" alt="logo" />
        </div>
        <div className="rightNav">
          <input
            value={inputValue}
            type="text"
            placeholder="Search Food..."
            onChange={inputSearch}
          />
        </div>
      </div>

      <div className="bottomNav">
        <button onClick={() => filterType("all")}>All</button>
        <button onClick={() => filterType("breakfast")}>Breakfast</button>
        <button onClick={() => filterType("lunch")}>Lunch</button>
        <button onClick={() => filterType("dinner")}>Dinner</button>
      </div>
    </div>
  );
};

export default Navbar;
