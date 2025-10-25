import AirIcon from "@mui/icons-material/Air";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import InvertColorsIcon from "@mui/icons-material/InvertColors";
import HighlightBox from "../../src/components/Highlightbox";
import VisibilityIcon from '@mui/icons-material/Visibility';
import CompressIcon from '@mui/icons-material/Compress';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';

const TodayHighlights = ({ weatherData, airQualityData }) => {
  const { main, visibility, sys } = weatherData;
  const airQualityIndex = airQualityData?.aqi; // Numeric AQI from AQICN
  const components = airQualityData?.iaqi || {}; // Individual pollutant values

  const highlights = [
    { title: "Humidity", value: `${main.humidity}%`, Icon: InvertColorsIcon },
    { title: "Pressure", value: `${main.pressure} hPa`, Icon: CompressIcon },
    { title: "Visibility", value: `${(visibility / 1000).toFixed(1)} km`, Icon: VisibilityIcon },
    { title: "Feels Like", value: `${main.feels_like}°C`, Icon: DeviceThermostatIcon },
  ];

  // Determine AQI box color
  const getAQIColor = (aqi) => {
    if (aqi <= 50) return "green";
    if (aqi <= 100) return "yellowgreen";
    if (aqi <= 150) return "yellow";
    if (aqi <= 200) return "orange";
    return "red";
  };

  return (
    <div style={{ backgroundColor: "#4B5563", color: "white", width: "840px", borderRadius: "0.5rem", padding: "30px" }}>
      <div style={{ fontSize: "20px", fontWeight: "600" }}>Today's Highlights</div>

      <div style={{ display: "flex", gap: "18px", marginTop: "15px" }}>
        {/* AQI Card */}
        <div style={{ backgroundColor: "#374151", color: "white", padding: "1rem", borderRadius: "0.5rem", width: "370px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "22px" }}>
            <p>Air Quality Index</p>
            <div style={{
              fontSize: "16px",
              fontWeight: "700",
              backgroundColor: getAQIColor(airQualityIndex),
              height: "28px",
              minWidth: "50px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}>
              {airQualityIndex}
            </div>
          </div>
          <div>
            <AirIcon style={{ fontSize: "35px", marginTop: "10px" }} />
            <div style={{ marginTop: "1rem", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
              {Object.entries(components).map(([key, val]) => (
                <div key={key}>
                  <p style={{ fontWeight: "bold" }}>{key.toUpperCase()}</p>
                  <p>{val?.v} µg/m³</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sunrise/Sunset Card */}
        <div style={{ backgroundColor: "#374151", color: "white", padding: "1rem", borderRadius: "0.5rem", width: "385px" }}>
          <div style={{ fontSize: "22px" }}>
            <p>Sunrise & Sunset</p>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "10px" }}>
              <div style={{ textAlign: "center" }}>
                <WbSunnyIcon style={{ fontSize: "40px" }} />
                <p style={{ fontSize: "22px", marginTop: "5px" }}>{new Date(sys.sunrise * 1000).toLocaleTimeString()}</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <NightsStayIcon style={{ fontSize: "40px" }} />
                <p style={{ fontSize: "22px", marginTop: "5px" }}>{new Date(sys.sunset * 1000).toLocaleTimeString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Other Highlights */}
      <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
        {highlights.map((highlight, index) => (
          <HighlightBox key={index} title={highlight.title} value={highlight.value} Icon={highlight.Icon} />
        ))}
      </div>
    </div>
  );
};

export default TodayHighlights;
