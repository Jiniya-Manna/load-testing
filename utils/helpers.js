import http from 'k6/http';
import { check } from 'k6';

export const httpGetRequest = (url) => {
  return http.get(url);
};

export const validateResponse = (res) => {
  return check(res, {
    'status is 200': (r) => r.status === 200,
    'response time is < 500ms': (r) => r.timings.duration < 500,
  });
};
