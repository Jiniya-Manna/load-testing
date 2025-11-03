import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 3, // Keep low for smoke testing
  duration: '1m', // Short test duration
};

export default function () {
  const res = http.get('http://localhost:4000/');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time is < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1); // Pause before the next request
}
