import { useState, useEffect } from "react";
import zarahLabsLogo from "./assets/zarahlabs-logo1.png";
import "./App.css";

function App() {
  // Stores all countries in list
  const [countryNames, setCountryNames] = useState([]);

  // Stores country selected by user
  const [selectedCountry, setSelectedCountry] = useState("");

  // Stores public holiday data for selected data
  const [publicHoliday, setPublicHoliday] = useState([]);

  // Stores current year
  const currentYear = new Date().getFullYear();
  const validFrom = `${currentYear}-01-01`;
  const validTo = `${currentYear}-12-31`;

  // Fetches list of countries on load
  useEffect(() => {
    fetch("https://openholidaysapi.org/Countries")
      .then((res) => res.json())

      // Data mapped to an array by isocode and country name
      .then((data) => {
        const names = data.map((country) => ({
          code: country.isoCode,
          name: country.name.find((item) => item.language === "EN")?.text || "",
        }));

        // Array data stored
        setCountryNames(names);
      });
  }, []);

  // Fetches public holidays for selected country code
  useEffect(() => {
    // if no country is selected then do nothing
    if (!selectedCountry) return;

    // country isocode and current year parsed into fetch url
    fetch(
      `https://openholidaysapi.org/PublicHolidays?countryIsoCode=${selectedCountry}&validFrom=${validFrom}&validTo=${validTo}`
    )
      .then((res) => res.json())

      // Data for selected country mapped to an array by start data and holiday name
      .then((data) => {
        const holidays = data.map((holiday) => ({
          start: new Date(holiday.startDate).toDateString(),
          name: holiday.name.find((a) => a.language === "EN")?.text || "",
        }));

        //Array data stored
        setPublicHoliday(holidays);
        console.log(publicHoliday);
      });
  }, [selectedCountry, validFrom, validTo]);

  return (
    <>
      <h1>Public Holiday Finder</h1>
      <div>
        <select onChange={(event) => setSelectedCountry(event.target.value)}>
          <option>Select country</option>
          {countryNames.map((country) => (
            <option key={country.code} value={country.code}>
              {country.name}
            </option>
          ))}
        </select>

        <ul>
          {publicHoliday.map((holiday) => (
            <li>
              {holiday.start}: {holiday.name}
            </li>
          ))}
        </ul>
      </div>
      <p>A project powered by Zarah Labs®</p>
      <a href="https://react.dev" target="_blank">
        <img src={zarahLabsLogo} className="logo" alt="Zarah Labs Logo" />
      </a>
    </>
  );
}

export default App;
