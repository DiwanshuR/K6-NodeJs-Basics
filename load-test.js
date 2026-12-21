import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,            // 10 virtual users (concurrent users)
  duration: '30s',    // test will run for 30 seconds
  
  // performance theshold, define pass/fail criteria
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% requests < 500ms -> percentile 
    http_req_failed: ['rate<0.01'],   // <1% failures , error rate
  },
};

// this functions runs for every VU and executes in loop 
export default function () {
  const res = http.get('http://localhost:3000/users');

//check that response is successful
  check(res, {
    'status is 200': (r) => r.status === 200,
    'has data': (r) => JSON.parse(r.body).data.length > 0,
  });

  sleep(1);
}