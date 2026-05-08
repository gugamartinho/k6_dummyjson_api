import http from 'k6/http';
import { sleep, group } from 'k6';
import { PERFORMANCE_THRESHOLDS } from '../../config/thresholds.js';
import { LOAD_PROFILE } from '../../config/stages.js';
import { ENDPOINTS } from '../../config/endpoints.js';
import { checkProductsList, checkProductDetail, checkProductSearch } from '../../utils/productChecks.js';
import { getRandomProductId, getRandomSearchQuery } from '../../utils/helpers.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
  stages: LOAD_PROFILE.load,
  thresholds: PERFORMANCE_THRESHOLDS.load,
};

export default function () {
  group('Products - List', function () {
    const response = http.get(ENDPOINTS.products.list);
    checkProductsList(response);
    sleep(0.5);
  });

  group('Products - Detail', function () {
    const productId = getRandomProductId();
    const response = http.get(ENDPOINTS.products.detail(productId));
    checkProductDetail(response);
    sleep(0.5);
  });

  group('Products - Search', function () {
    const query = getRandomSearchQuery();
    const response = http.get(ENDPOINTS.products.search(query));
    checkProductSearch(response);
    sleep(0.5);
  });
}


export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
  };
}