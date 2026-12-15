
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 상품 조회 API
    if (url.pathname === "/api/pdd/item") {
      if (request.method !== "GET") {
        return Response.json(
          { error: "GET 요청만 지원합니다." },
          { status: 405 }
        );
      }

      const itemId = url.searchParams.get("item_id");

      if (!itemId || !/^\d+$/.test(itemId)) {
        return Response.json(
          { error: "올바른 상품 ID가 필요합니다." },
          { status: 400 }
        );
      }

      if (!env.TMAPI_API_KEY) {
        return Response.json(
          { error: "TMAPI API 키가 등록되지 않았습니다." },
          { status: 500 }
        );
      }

      try {
        const apiUrl = new URL(
          "https://api.tmapi.top/pdd/item_detail"
        );

        apiUrl.searchParams.set("item_id", itemId);

        const response = await fetch(apiUrl, {
          method: "GET",
          headers: {
            apikey: env.TMAPI_API_KEY
          }
        });

        const result = await response.json();

        return Response.json(result, {
          status: response.status
        });

      } catch (error) {
        return Response.json(
          { error: "상품 조회 중 오류가 발생했습니다." },
          { status: 502 }
        );
      }
    }

    // 그 외 주소는 기존 웹사이트 표시
    return env.ASSETS.fetch(request);
  }
};
