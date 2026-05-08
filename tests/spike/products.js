import http from 'k6/http';
import { sleep, group } from 'k6';
import { PERFORMANCE_THRESHOLDS } from '../../config/thresholds.js';
import { LOAD_PROFILE } from '../../config/stages.js';
import { ENDPOINTS } from '../../config/endpoints.js';
import { checkProductsList } from '../../utils/productChecks.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
  stages: LOAD_PROFILE.spike,
  thresholds: PERFORMANCE_THRESHOLDS.spike,
};

export default function () {
  group('Products - Spike Test', function () {
    const response = http.get(ENDPOINTS.products.list);
    checkProductsList(response);
    sleep(0.1);
  });
}


export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
  };
}