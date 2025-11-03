import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10m', target: 200 }, // Ramp up to 200 users in 10 minutes
    { duration: '30m', target: 200 }, // Hold 200 users for 30 minutes
    { duration: '5m', target: 0 }, // Ramp down to 0 users
  ],
};

export default function () {
  const res = http.get('http://localhost:4000/');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time is < 800ms': (r) => r.timings.duration < 800,
  });

  sleep(1); // Wait 1 second before the next request
}