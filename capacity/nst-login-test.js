import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '5m', target: 500 },  // Ramp up to 500 users
    { duration: '5m', target: 1000 }, // Increase to 1000 users
    { duration: '5m', target: 1500 }, // Increase to 1500 users
    { duration: '5m', target: 2000 }, // Increase to 2000 users
    { duration: '5m', target: 2500 }, // Push to 2500 users
    { duration: '5m', target: 3000 }, // Push further to 3000 users
    { duration: '5m', target: 0 },    // Ramp down to 0 users
  ],
};

export default function () {
  const res = http.get('http://localhost:4000/');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time is < 1000ms': (r) => r.timings.duration < 1000,
  });

  sleep(1); // Simulate real user behavior
}
