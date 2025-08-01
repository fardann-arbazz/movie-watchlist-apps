import http from "k6/http";
import { check, sleep } from "k6";
import { Counter, Rate } from "k6/metrics";

// Custom metrics
const errorRate = new Rate("error_rate");
const successfulRequests = new Counter("successful_requests");

export let options = {
  stages: [
    { duration: "10s", target: 100 },
    { duration: "10s", target: 300 },
    { duration: "20s", target: 500 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<500"],
    http_req_failed: ["rate<0.05"],
  },
};

export default function () {
  const res = http.get("http://localhost:8080/api/movies/want-to-watch", {
    headers: {
      Authorization: `Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJKb2huIGRvZSIsInVzZXJfaWQiOjEsImV4cCI6MTc1MzkzNTY0Nn0.b9V-0PDYnbl7eKbd-mV5tIg2SVcLI99qPOr6cPefe8E`,
    },
    timeout: "10s",
  });

  if (typeof __ITER !== "undefined" && typeof __VU !== "undefined" && __ITER === 0 && __VU === 1) {
    console.log(`=== DEBUG INFO ===`);
    console.log(`Status: ${res.status}`);
    console.log(`Response time: ${res.timings.duration || 0}ms`);
    console.log(`Response body: ${String(res.body).substring(0, 200)}...`);
  }

  const result = check(res, {
    "status is 200": (r) => r.status === 200,
    "body is not empty": (r) => r.body && r.body.length > 0,
    "response time < 500ms": (r) => (r.timings.duration || 0) < 500,
    "valid JSON response": (r) => {
      try {
        JSON.parse(r.body);
        return true;
      } catch (e) {
        return false;
      }
    },
  });

  if (result) {
    successfulRequests.add(1);
  } else {
    errorRate.add(1);
  }

  sleep(0.1);
}

export function handleSummary(data) {
  const metrics = data.metrics;
  const httpReqs = metrics.http_reqs?.count || 0;
  const httpRate = metrics.http_reqs?.rate || 0;
  const durationAvg = metrics.iteration_duration?.avg || 0;
  const p95 = metrics.http_req_duration?.["p(95)"] || 0;
  const avgResTime = metrics.http_req_duration?.avg || 0;
  const errRate = metrics.http_req_failed?.rate || 0;

  return {
    stdout: `
📊 === LOAD TEST RESULTS ===
⏱️  Avg Iteration Duration: ${(durationAvg / 1000).toFixed(2)}s
📈 Total Requests: ${httpReqs}
✅ Success Rate: ${((1 - errRate) * 100).toFixed(2)}%
❌ Error Rate: ${(errRate * 100).toFixed(2)}%
⚡ Requests/sec: ${httpRate.toFixed(2)} req/s
🕐 Avg Response Time: ${avgResTime.toFixed(2)}ms
🔥 P95 Response Time: ${p95.toFixed(2)}ms

📋 === PERFORMANCE ANALYSIS ===
${errRate > 0.1 
  ? "❌ KRITIK: Error rate tinggi! Cek koneksi dan server." 
  : "✅ Error rate normal."
}
${p95 > 500 
  ? "⚠️  PERINGATAN: Response time tinggi. Perlu optimisasi." 
  : "✅ Response time bagus."
}
${httpRate > 500 
  ? "🚀 EXCELLENT: Throughput tinggi!" 
  : httpRate > 200 
    ? "✅ Throughput normal." 
    : "⚠️  Throughput rendah, mungkin ada bottleneck."
}

🎯 === REKOMENDASI ===
- Target response time: < 100ms untuk GET sederhana
- Target throughput: > 1000 req/s untuk API Rust yang optimal
- Target error rate: < 1%
    `,
  };
}
