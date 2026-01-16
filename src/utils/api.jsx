import axios from "axios";

const api = axios.create({

  headers: {
    'x-rapidapi-key': 'b83b3a0902msh633c26c40f19f55p192d94jsn45f841e4d276',
    'x-rapidapi-host': 'yt-api.p.rapidapi.com'
  }
});

export default api;