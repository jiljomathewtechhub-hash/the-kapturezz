import { useEffect, useState, useRef } from "react";
import axios from "axios";

const FALLBACK_KEY = "13d6b37193e669f9381e83167b331800";
const API_KEY = process.env.REACT_APP_OPENWEATHER_KEY || FALLBACK_KEY;
const API_BASE = "https://api.openweathermap.org/data/2.5/weather";

export default function WeatherWidget() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const activeRequest = useRef(null);

  function cancelActiveRequest() {
    if (activeRequest.current) {
      try {
        activeRequest.current.cancel("New request started");
      } catch (e) {}
      activeRequest.current = null;
    }
  }

  function iconUrl(icon) {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }

  async function fetchWeatherByParams(params) {
    if (!API_KEY || API_KEY === "YOUR_OPENWEATHER_KEY") {
      setErrorMsg("Weather API key missing.");
      setWeather(null);
      return;
    }

    cancelActiveRequest();
    setLoading(true);
    setErrorMsg(null);

    const source = axios.CancelToken.source();
    activeRequest.current = source;

    try {
      const res = await axios.get(API_BASE, {
        params: { ...params, appid: API_KEY, units: "metric" },
        timeout: 10000,
        cancelToken: source.token,
      });

      setWeather(res.data);
      setErrorMsg(null);
    } catch (err) {
      if (axios.isCancel(err)) return;

      if (axios.isAxiosError(err) && err.response) {
        const status = err.response.status;
        if (status === 401) setErrorMsg("Unauthorized (401) — check your API key.");
        else if (status === 403) setErrorMsg("Forbidden (403).");
        else if (status === 404) setErrorMsg("Location not found (404).");
        else setErrorMsg(`API error ${status}`);
      } else {
        setErrorMsg("Unable to fetch weather.");
      }
      setWeather(null);
    } finally {
      activeRequest.current = null;
      setLoading(false);
    }
  }

  async function fetchByGeolocation() {
    if (!navigator.geolocation) {
      setErrorMsg("Geolocation not supported.");
      return;
    }

    const getPos = () =>
      new Promise((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 8000 })
      );

    try {
      const pos = await getPos();
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      await fetchWeatherByParams({ lat, lon });
    } catch {
      await fetchWeatherByParams({ q: "Kerala" });
    }
  }

  async function fetchByCity(city) {
    if (!city || city.trim().length === 0) {
      setErrorMsg("Please enter a city name.");
      setWeather(null);
      return;
    }
    await fetchWeatherByParams({ q: city.trim() });
  }

  useEffect(() => {
    fetchByGeolocation();
    return () => cancelActiveRequest();
  }, []);

  function onKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      fetchByCity(query);
    }
  }

  function renderWeatherCard() {
    if (loading) return <div className="text-sm text-slate-500">Loading weather...</div>;
    if (errorMsg) return <div className="text-sm text-red-600">{errorMsg}</div>;
    if (!weather) return <div className="text-sm text-slate-500">Weather unavailable</div>;

    const { name, main, weather: wArr, wind } = weather;
    const w = wArr && wArr[0];

    return (
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {w?.icon && (
          <img
            src={iconUrl(w.icon)}
            alt={w.description}
            style={{ width: 72, height: 72 }}
          />
        )}
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>{name}</div>
          <div style={{ color: "#475569", marginTop: 4 }}>
            <span style={{ fontSize: 20, fontWeight: 700 }}>{Math.round(main.temp)}°C</span>{" "}
            • <span style={{ textTransform: "capitalize" }}>{w?.description}</span>
          </div>
          <div style={{ marginTop: 6, color: "#64748b", fontSize: 13 }}>
            Humidity: {main.humidity}% • Wind: {wind?.speed ?? "-"} m/s
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <div style={{ fontWeight: 700 }}>Current Weather</div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="small-btn" onClick={() => { setQuery(""); fetchByGeolocation(); }}>
            Use my location
          </button>
          <button className="small-btn" onClick={() => { if (weather?.name) fetchByCity(weather.name); else fetchByGeolocation(); }}>
            Refresh
          </button>
        </div>
      </div>

      <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center" }}>
        <input
          type="search"
          placeholder="Search city, e.g. London or Mumbai"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          style={{ flex: 1 }}
          className="p-2 border rounded"
        />
        <button className="btn btn-primary" onClick={() => fetchByCity(query)} disabled={loading}>
          Search
        </button>
      </div>

      <div style={{ marginTop: 12 }}>{renderWeatherCard()}</div>
    </div>
  );
}
