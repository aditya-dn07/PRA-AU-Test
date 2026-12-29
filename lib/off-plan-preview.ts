import "server-only";

export const offPlanPreviewPath = "/off-the-plan";

export function offPlanPreviewEnabled() {
  return process.env.NODE_ENV === "development" && process.env.PRA_AU_OFF_PLAN_LOCAL === "1";
}
