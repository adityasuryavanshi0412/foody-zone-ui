import { useContext } from "react";
import "./MainSection.css";
import { DataContext } from "../Data/DataProvider";

const MainSection = () => {
  const { foodData } = useContext(DataContext);
  return (
    <div className="mainContainer">
      {foodData.map((e, i) => {
        return (
          <div key={i} className="card">
            <div className="topCard">
              <div className="image">
                <img src={e.image} alt="FoodImage" />
              </div>
              <div className="texts">
                <h2>{e.name}</h2>
                <p>{e.text}</p>
              </div>
            </div>
            <div className="btn">
              <button>₹{e.price.toFixed(2)}</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MainSection;
