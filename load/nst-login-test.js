import { sleep } from 'k6';
import { httpGetRequest, validateResponse } from '../utils/helpers.js';

const config = {
  url: "http://localhost:4000"
};

export const options = {
  stages: [
    { duration: '5m', target: 100 },
    { duration: '30m', target: 100 },
    { duration: '5m', target: 0 },
  ],
};

export default function () {
  const res = httpGetRequest(config.url);
  validateResponse(res);
  sleep(1);
}
