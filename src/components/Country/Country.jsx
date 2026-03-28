import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCount, handleCountriesVisited }) => {
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    // sistem 1
    if (visited) {
      setVisited(false);
      handleVisitedCount(false);
       handleCountriesVisited(country,false);
    } else {
      setVisited(true);
      handleVisitedCount(true);
       handleCountriesVisited(country,true);
    }
    
  };

  return (
    <div className={`country ${visited && "country-visited"}`}>
      <h5>Country Name : {country.name.common}</h5>
      <img src={country.flags.flags.png} alt="" />
      <small>
        Area : {country.area.area}{" "}
        {country.area.area > 300000 ? "Big Country" : "Small Country"}
      </small>{" "}
      <br />
      <button onClick={handleVisited}>
        {visited ? "Visited" : "Not Visited"}
      </button>
    </div>
  );
};

export default Country;
