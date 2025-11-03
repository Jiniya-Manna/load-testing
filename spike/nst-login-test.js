import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 2000 }, // Fast ramp-up to 2000 users
    { duration: '1m', target: 0 }, // Quick ramp-down to 0 users
  ],
};

export default function () {
  const res = http.get('http://localhost:4000/');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time is < 1000ms': (r) => r.timings.duration < 1000,
  });

  sleep(1); // Simulate user behavior
}
