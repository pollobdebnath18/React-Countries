import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countres.css";

const Countries = ({ countriesPromise }) => {
  // const [num, setNum] = useState(0);
  const [countriesVisited, setCountriesVisited] = useState([]);

  const handleCountriesVisited = (country) => {
    console.log("visited country", country);
    const isExist = countriesVisited.find(
      (c) => c.name.common == country.name.common,
    );
    if (isExist) {
      const remaining = countriesVisited.filter(
        (c) => c.name.common !== country.name.common,
      );
      setCountriesVisited(remaining);
    } else {
      const newCountries = [...countriesVisited, country];
      setCountriesVisited(newCountries);
    }
  };

  // const handleVisitedCount = (visited) => {
  //   if (visited) {
  //     setNum(num + 1);
  //   } else {
  //     setNum(num - 1);
  //   }
  // };
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  // console.log(countries);
  return (
    <div>
      <h2>Total Countries : {countries.length}</h2>
      {/* <h5>Visisted Total Countries : {num}</h5> */}
      <h5>Visited Countries using array : {countriesVisited.length}</h5>
      <div className="countryParent">
        {countries.map((country) => (
          <Country
            // handleVisitedCount={handleVisitedCount}
            handleCountriesVisited={handleCountriesVisited}
            key={country.ccn3.ccn3}
            country={country}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
