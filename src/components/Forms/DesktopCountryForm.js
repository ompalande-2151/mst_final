import { reactIcons } from "../../utils/icons";
const DesktopCountryForm = ({
  errorMsg,
  handleCityChange,
  selectedState,
  cities,

  handleCountryChange,
  selectedCountry,
  Country,
  handleStateChange,
  states
}) => {
  return (
    <>
      <div className="input_field mb-3 lg:mb-0">
        <div className="relative">
          <label className="mb-2 block">Country</label>
          <select
            className="bg-[#786e6e4d] text-12 lg:text-14"
            onChange={handleCountryChange}
            value={selectedCountry}
          >
            {Country.getAllCountries().map((country) => {
              return (
                <option
                  className="bg-black text-white"
                  key={country.isoCode}
                  value={country.isoCode}
                >
                  {country.name}
                </option>
              );
            })}
          </select>
          <span className="absolute top-[43px] lg:top-[50px] right-[10px]">
            {reactIcons.arrowDown}
          </span>
        </div>
      </div>

      <div className="input_field mb-3 lg:mb-0">
        <div className="relative">
          <label className="mb-2 block">State</label>
          <select
            value={selectedState}
            onChange={handleStateChange}
            disabled={!selectedCountry}
            className="bg-[#786e6e4d] text-12 lg:text-14"
            name="state"
          >
            <option className="bg-black text-white " value="">
              Select State
            </option>
            {states.map((state) => (
              <option
                className="bg-black text-white "
                key={state.isoCode}
                value={state.isoCode}
              >
                {state.name}
              </option>
            ))}
          </select>
          <span className="absolute top-[43px] lg:top-[50px] right-[10px]">
            {reactIcons.arrowDown}
          </span>
        </div>
        {errorMsg.state && <div className="form-eror">{errorMsg.state}</div>}
      </div>
      <div className="input_field mb-3 lg:mb-0">
        <div className="relative">
          <label className="mb-2 block">City</label>
          <select
            className="bg-[#786e6e4d] text-12 lg:text-14"
            onChange={handleCityChange}
            disabled={!selectedState}
          >
            <option className="bg-black text-white" value="">
              Select City
            </option>
            {cities.map((city) => (
              <option
                className="bg-black text-white"
                key={city.name}
                value={city.name}
              >
                {city.name}
              </option>
            ))}
          </select>
          <span className="absolute top-[43px] lg:top-[50px] right-[10px]">
            {reactIcons.arrowDown}
          </span>
        </div>
        {errorMsg.city && <div className="form-eror">{errorMsg.city}</div>}
      </div>
    </>
  );
};
export default DesktopCountryForm;
