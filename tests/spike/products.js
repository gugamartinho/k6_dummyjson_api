import http from 'k6/http';
import { sleep, group } from 'k6';
import { LOAD_PROFILE } from '../../config/stages.js';
import { ENDPOINTS } from '../../config/endpoints.js';
import { checkProductsList } from '../../utils/productChecks.js';

export const options = {
  stages: LOAD_PROFILE.spike,
};

export default function () {
  group('Products - Spike Test', function () {
    const response = http.get(ENDPOINTS.products.list);
    checkProductsList(response);
    sleep(0.1);
  });
}
