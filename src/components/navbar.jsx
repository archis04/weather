import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import FilterDramaTwoToneIcon from '@mui/icons-material/FilterDramaTwoTone';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';

const Navbar = ({ onSearch, error }) => { // Added error prop
  const [searchCity, setSearchCity] = useState("");

  const handleSearchClick = () => {
    if (searchCity.trim()) {
      onSearch(searchCity);
    }
  };

  return (
    <nav
      style={{
        justifyContent: "space-between",
        display: "flex",
        alignItems: "center",
        marginTop: "10px",
        padding: "10px 30px"
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
        <FilterDramaTwoToneIcon />
        <p style={{ fontWeight: "bold", fontSize: "20px" }}>Weather</p>
      </div>

      {/* Search Bar */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "4px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <TextField
            variant="outlined"
            placeholder="Search city 'London'"
            size="small"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            style={{
              backgroundColor: "white",
              borderRadius: "2rem",
              width: "22rem",
            }}
            error={!!error} // turns red if error exists
            helperText={error ? error : ""} // shows error message below input
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <Button
            variant="contained"
            onClick={handleSearchClick}
            style={{ borderRadius: "6px", backgroundColor: '#4B5550' }}
          >
            Search
          </Button>
        </div>
      </div>

      
    </nav>
  );
};

export default Navbar;
