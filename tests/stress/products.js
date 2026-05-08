import http from 'k6/http';
import { sleep, group } from 'k6';
import { LOAD_PROFILE } from '../../config/stages.js';
import { ENDPOINTS } from '../../config/endpoints.js';
import { checkProductsList, checkProductDetail } from '../../utils/productChecks.js';
import { getRandomProductId } from '../../utils/helpers.js';

export const options = {
  stages: LOAD_PROFILE.stress,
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
