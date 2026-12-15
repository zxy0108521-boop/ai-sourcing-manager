
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/product") {
      if (request.method !== "POST") {
        return Response.json(
          { error: "POST 요청만 가능합니다." },
          { status: 405 }
        );
      }

      const apiKey = String(env.TMAPI_API_KEY || "")
        .replace(/[\r\n]/g, "")
        .trim();

      if (!apiKey) {
        return Response.json(
          {
            success: false,
            error: "TMAPI_API_KEY가 등록되지 않았습니다."
          },
          { status: 500 }
        );
      }

      const headers = {
        apikey: apiKey,
        "Content-Type": "application/json"
      };

      try {
        const body = await request.json();
        const productUrl = String(body.url || "").trim();

        if (!productUrl) {
          return Response.json(
            { error: "상품 링크를 입력해 주세요." },
            { status: 400 }
          );
        }

        const parsedUrl = new URL(
          productUrl.startsWith("http")
            ? productUrl
            : `https://${productUrl}`
        );

        const host = parsedUrl.hostname.toLowerCase();

        let result;
        let platform;

        // 1688 상품 조회
        if (
          host === "1688.com" ||
          host.endsWith(".1688.com")
        ) {
          platform = "1688";

          const response = await fetch(
            "https://api.tmapi.top/1688/item_detail_by_url",
            {
              method: "POST",
              headers,
              body: JSON.stringify({
                url: parsedUrl.href,
                language: "ko"
              })
            }
          );

          result = await response.json();

          if (!response.ok) {
            return Response.json({
              success: false,
              platform,
              stage: "detail",
              result
            }, { status: 502 });
          }
        }

        // 핀둬둬 상품 조회
        else if (
          host === "yangkeduo.com" ||
          host.endsWith(".yangkeduo.com") ||
          host === "pinduoduo.com" ||
          host.endsWith(".pinduoduo.com")
        ) {
          platform = "pinduoduo";

          // 공유 링크 분석
          const parseResponse = await fetch(
            "https://api.tmapi.top/tools/parse/url",
            {
              method: "POST",
              headers,
              body: JSON.stringify({
                url: parsedUrl.href
              })
            }
          );

          const parsed = await parseResponse.json();

          if (!parseResponse.ok || parsed.code !== 200) {
            return Response.json({
              success: false,
              platform,
              stage: "parse",
              result: parsed
            }, { status: 502 });
          }

          const itemId = parsed.data?.id;
          const parsedPlatform = String(
            parsed.data?.plat || ""
          ).toLowerCase();

          if (!itemId || parsedPlatform !== "pinduoduo") {
            return Response.json({
              success: false,
              platform,
              stage: "parse",
              message: "핀둬둬 상품 ID를 확인하지 못했습니다.",
              result: parsed
            }, { status: 422 });
          }

          // 상품 상세 조회
          const detailUrl = new URL(
            "https://api.tmapi.top/pdd/item_detail"
          );

          detailUrl.searchParams.set("item_id", itemId);

          const detailResponse = await fetch(detailUrl, {
            method: "GET",
            headers: {
              apikey: apiKey
            }
          });

          result = await detailResponse.json();

          if (!detailResponse.ok) {
            return Response.json({
              success: false,
              platform,
              itemId,
              stage: "detail",
              result
            }, { status: 502 });
          }
        }

        else {
          return Response.json({
            success: false,
            error: "현재 핀둬둬와 1688만 지원합니다."
          }, { status: 400 });
        }

        return Response.json({
          success: true,
          platform,
          product: result
        });

      } catch (error) {
        return Response.json({
          success: false,
          error: "상품 조회 중 오류가 발생했습니다.",
          message: String(error)
        }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
