import axios from "axios";

const api = axios.create({

  headers: {
    'x-rapidapi-key': '733bf6f8c4mshe061d86e95ec5f2p1c6bfbjsn5f9071316d97',
    'x-rapidapi-host': 'yt-api.p.rapidapi.com'
  }
});

export default api;