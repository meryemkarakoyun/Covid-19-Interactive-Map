import { createAsyncThunk } from "@reduxjs/toolkit";
import { totalApi } from "../utils/api";
import axios from "axios";

export const getDetails = createAsyncThunk(
  "covid/getDetails",
  async (country) => {
    //Ülkenin covid verilerini alacak isteği hazırla
    const req1 = totalApi.get("reports", { params: { region_name: country } });

    //Ülkenin detay verilerini alacak isteği hazırla(Farklı api)
    const req2 = axios.get(`/api/countries/v5?q=${country}`, {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_RESTCOUNTRIES_KEY}`
      }
    });

    //Promise.all: api isteklerini paralel olarak atar
    //Sırayla attığımızdaki zaman kaybını önlemek için api isteklerini aynı anda atıyoruz.
    const [res1, res2] = await Promise.all([req1, req2]);

    //Apidan gelen verileri değişkene aktar
    const covidData = res1.data?.data?.[0] || {};
    const countryData = res2.data?.data?.objects?.[0] || {};

    //İhtiyacımız olan verileri al
    const payload = {
      day: covidData?.date,
      cases: covidData?.confirmed,
      deaths: covidData?.deaths,
      active: covidData?.active,
      country: countryData?.names?.common,
      continent: countryData?.region,
      population: countryData?.population,
      capital: countryData?.capitals?.[0]?.name,
      flag: {
        png: countryData?.flag?.url_png,
        alt: countryData?.flag?.description || "Flag",
      },
      currency: countryData?.currencies?.[0]?.name,
    };

    return payload;
  }
);
