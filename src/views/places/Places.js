// ** React Imports
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import classes from "./Places.module.css";
import axios from "axios";

// ** Reactstrap Imports
import {
  Input,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  InputGroup,
  Button,
  Spinner,
} from "reactstrap";

const Places = (props, { className }) => {
  // ** State
  const dispatch = useDispatch();
  const inputRef = useRef(null);
  const [currentLocation, setCurrentLocation] = useState({});
  const [places, setPlaces] = useState([]);
  const [toggleDropdown, setToggleDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  async function findPlaces(e) {
    const value = e.target.value;
    console.log(value);
    await navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCurrentLocation({ lat: latitude, lng: longitude });
      },
      () => {}
    );

    if (value.length >= 2) {
      setLoading(true);
      const config = {
        url: `${process.env.REACT_APP_ENDPOINT}/maps-search`,
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        data: {
          location: value,
          lat: currentLocation.lat,
          lng: currentLocation.lng,
        },
      };

      return await axios(config)
        .then((response) => {
          setLoading(false);
          const data = response.data.data.predictions;
          if (data.length > 0) {
            setToggleDropdown(true);
            setPlaces(data);
          } else {
            setToggleDropdown(false);
            setPlaces([]);
          }
        })
        .catch((errors) => {
          setLoading(false);
          return errors.response;
        });
    } else {
      setToggleDropdown(false);
      setPlaces([]);
    }
  }

  async function getLocation(placeId, location) {
    setToggleDropdown(false);
    props.onPlaceLoading(true);
    const config = {
      url: `${process.env.REACT_APP_ENDPOINT}/maps-place-id`,
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      data: {
        place_id: placeId,
        location: location,
      },
    };

    return await axios(config)
      .then((response) => {
        const location = response.data.data.result.geometry;
        props.onGetPlaceLocation(location);
        props.onPlaceLoading(false);
      })
      .catch((errors) => {
        props.onPlaceLoading(false);
        return errors.response;
      });
  }

  function resetSearch() {
    setToggleDropdown(false);
    inputRef.current.value = null;
  }

  return (
    <div className={`search-places mt-3`}>
      <h3 className="d-flex align-items-center">
        Find Places{" "}
        {loading ? (
          <Spinner
            color="warning"
            style={{ width: "1.5rem", height: "1.5rem", marginLeft: "10px" }}
          >
            Loading...
          </Spinner>
        ) : (
          ""
        )}
      </h3>
      <div className={`find-places`}>
        <div className={`${classes.placesContainer}`}>
          <InputGroup>
            <Input
              ref={inputRef}
              onInput={findPlaces}
              type="text"
              name="places"
              placeholder="Search..."
              className={`${className}`}
            />
            {toggleDropdown ? (
              <Button type="button" onClick={resetSearch}>
                Clear
              </Button>
            ) : (
              ""
            )}
          </InputGroup>
          {toggleDropdown ? (
            <div className={`${classes.dropdownList}`}>
              {places?.map((row, index) => {
                return (
                  <div key={index} className={`${classes.ddItem}`}>
                    <button
                      type="button"
                      className="btn"
                      onClick={() =>
                        getLocation(
                          row.place_id,
                          row.structured_formatting.main_text
                        )
                      }
                    >
                      {row.structured_formatting.main_text}
                      <br />
                      <div className={classes.description}>
                        {row.description}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export default Places;
