import { useRouter } from 'vue-router';
import { parsePayUrlParams, buildPayUrlQuery } from '../utils/urlParams';

export function usePayResultNavigation() {
  const router = useRouter();

  function goToResult(orderId) {
    if (!orderId) return;
    router.push({
      name: 'pay-result',
      query: { ...buildPayUrlQuery(parsePayUrlParams()), oid: orderId },
    });
  }

  return { goToResult };
}
