import { describe, expect, it, vi } from "vitest";
import { landingConfig } from "@/lib/landing-config";
import { checkoutWithCampaign, emitLandingEvent, formatPrice, youtubeId } from "@/lib/landing";

describe("Regras do treinamento", () => {
  it("utiliza o vídeo oficial informado", () => {
    expect(youtubeId(landingConfig.youtubeUrl)).toBe("TsC9Qbe_89M");
  });
  it("direciona ao checkout oficial com o modo fornecido", () => {
    expect(checkoutWithCampaign(landingConfig.checkoutUrl, "")).toBe("https://pay.hotmart.com/T108646514R?checkoutMode=10");
  });
  it("utiliza o e-mail oficial de suporte", () => {
    expect(landingConfig.supportEmail).toBe("academy@mentalfullness.com.br");
  });
  it("oferece lançamento de R$ 39,90 (de R$ 149,39) limitado a 100 vagas", () => {
    expect(landingConfig.priceBRL).toBe(39.9);
    expect(landingConfig.compareAtPriceBRL).toBe(149.39);
    expect(landingConfig.limitedSpotsCount).toBe(100);
    expect(formatPrice(landingConfig.priceBRL).replace(/\s/g, " ")).toBe("R$ 39,90");
    expect(formatPrice(landingConfig.compareAtPriceBRL).replace(/\s/g, " ")).toBe("R$ 149,39");
  });
  it("preserva os parâmetros compatíveis de campanha no checkout", () => {
    const result = checkoutWithCampaign("https://pay.hotmart.com/ABC?off=real", "?utm_source=meta&utm_campaign=campanha&src=anuncio&email=private");
    expect(result).not.toBeNull();
    if (!result) return;
    const url = new URL(result);
    expect(url.searchParams.get("utm_source")).toBe("meta");
    expect(url.searchParams.get("utm_campaign")).toBe("campanha");
    expect(url.searchParams.get("src")).toBe("anuncio");
    expect(url.searchParams.get("off")).toBe("real");
    expect(url.searchParams.has("email")).toBe(false);
  });
  it("não inventa checkout quando não existe configuração oficial", () => {
    expect(checkoutWithCampaign(null, "?utm_source=meta")).toBeNull();
    expect(checkoutWithCampaign("https://example.com", "")).toBeNull();
  });
  it("aceita vídeo YouTube e não inventa vídeo ausente", () => {
    expect(youtubeId(null)).toBeNull();
    expect(youtubeId("https://youtu.be/abcdefghijk")).toBe("abcdefghijk");
    expect(youtubeId("https://www.youtube.com/watch?v=abcdefghijk")).toBe("abcdefghijk");
    expect(youtubeId("https://example.com/watch?v=abcdefghijk")).toBeNull();
  });
  it("mantém eventos internos desativados", () => {
    expect(landingConfig.tracking.enabled).toBe(false);
  });
  it("usa o Meta Pixel oficial 909729911522512", () => {
    expect(landingConfig.tracking.metaPixelId).toBe("909729911522512");
  });
  it("distingue a origem do clique no checkout quando rastreamento está ativo", () => {
    const handler = vi.fn();
    window.addEventListener("mental-fullness:event", handler);
    emitLandingEvent("checkout_click", true, { placement: "curriculum" });
    expect(handler).toHaveBeenCalledTimes(1);
    expect((handler.mock.calls[0]?.[0] as CustomEvent).detail).toEqual({
      name: "checkout_click",
      placement: "curriculum",
    });
    window.removeEventListener("mental-fullness:event", handler);
  });
});
import { hasTrackingConsent, pixelEventKey } from "@/lib/meta-pixel";
describe("Meta Pixel", () => {
  it("respeita recusa de cookies", () => {
    expect(hasTrackingConsent("denied")).toBe(false);
    expect(hasTrackingConsent(null)).toBe(true);
  });
  it("distingue eventos por página para evitar duplicidade", () => {
    expect(pixelEventKey("PageView", "/")).toBe(pixelEventKey("PageView", "/"));
    expect(pixelEventKey("PageView", "/")).not.toBe(pixelEventKey("ViewContent", "/"));
  });
});
