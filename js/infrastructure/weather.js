// Contract: getForecast(period) -> { unfavorable, description }

export class FakeWeather {
  constructor(unfavorable = false) {
    this.unfavorable = unfavorable;
  }

  getForecast() {
    return this.unfavorable
      ? { unfavorable: true, description: "overcast sky forecast" }
      : { unfavorable: false, description: "clear sky" };
  }
}

// Simulates the provider's API, which we cannot change.
export class ExternalWeatherApi {
  constructor(cloudCoverPct = 85) {
    this.cloudCoverPct = cloudCoverPct;
  }

  queryJson(lat, lon, isoDate) {
    return JSON.stringify({ cloud_cover_pct: this.cloudCoverPct, rain_mm: 0.0 });
  }
}

// Adapter pattern: speaks the interface the system expects (getForecast).
export class WeatherAdapter {
  static CLOUD_LIMIT_PCT = 60;

  constructor(api, lat = -23.0, lon = -46.0) {
    this.api = api;
    this.lat = lat; // illustrative coordinates
    this.lon = lon;
  }

  getForecast(period) {
    const isoDate = period.start.toISOString().slice(0, 10);
    const data = JSON.parse(this.api.queryJson(this.lat, this.lon, isoDate));
    const clouds = data.cloud_cover_pct;
    const rain = data.rain_mm;
    const bad = clouds > WeatherAdapter.CLOUD_LIMIT_PCT || rain > 0;
    return { unfavorable: bad, description: `${clouds}% clouds, ${rain} mm rain` };
  }
}
