const axios = require("axios");

const BASE_URL = "https://api.coingecko.com/api/v3";

async function getPrices(assetIds) {
    const response = await axios.get(`${BASE_URL}/simple/price`, {
        params: {
            ids: assetIds.join(","),
            vs_currencies: "usd"
        }
    });

    return response.data;
}

module.exports = { getPrices };
