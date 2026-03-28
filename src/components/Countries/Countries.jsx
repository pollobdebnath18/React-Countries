import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countres.css";

const Countries = ({ countriesPromise }) => {
  const [num, setNum] = useState(0);
  const handleVisitedCount = (visited) => {
    if(visited){
      setNum(num+1);
    }
    else{
      setNum(num-1);
    }
  };
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  // console.log(countries);
  return (
    <div>
      <h2>Total Countries : {countries.length}</h2>
      <h5>Visisted Countries : {num}</h5>
      <div className="countryParent">
        {countries.map((country) => (
          <Country
            handleVisitedCount={handleVisitedCount}
            key={country.ccn3.ccn3}
            country={country}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
