import axios from 'axios';

// Using a free, open exchange rate API base on INR
const BASE_URL = 'https://open.er-api.com/v6/latest/INR';

export const fetchExchangeRates = async () => {
  try {
    const response = await axios.get(BASE_URL);
    return response.data.rates; // Returns an object with currency conversion rates
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    return null;
  }
};