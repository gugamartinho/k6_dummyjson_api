import http from 'k6/http';
import { sleep, group } from 'k6';
import { PERFORMANCE_THRESHOLDS } from '../../config/thresholds.js';
import { LOAD_PROFILE } from '../../config/stages.js';
import { ENDPOINTS } from '../../config/endpoints.js';
import { checkProductsList, checkProductDetail } from '../../utils/productChecks.js';
import { getRandomProductId } from '../../utils/helpers.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
  stages: LOAD_PROFILE.stress,
  thresholds: PERFORMANCE_THRESHOLDS.stress,
};

export default function () {
  group('Products - List', function () {
    http.get(ENDPOINTS.products.list);
    sleep(0.1);
  });

  group('Products - Detail', function () {
    const productId = getRandomProductId();
    http.get(ENDPOINTS.products.detail(productId));
    sleep(0.1);
  });
}


export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
  };
}
