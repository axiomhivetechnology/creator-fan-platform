import { describe, expect, it, afterEach, vi } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";
import type { TrpcContext } from "./_core/context";

const user = {
  id: 8,
  openId: "fan-8",
  email: "fan@example.com",
  name: "Fan",
  loginMethod: "manus",
  role: "fan" as const,
  accountStatus: "active" as const,
  ageAcknowledgedAt: new Date(),
  marketingConsentAt: null,
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
};

function context(): TrpcContext {
  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

afterEach(() => vi.restoreAllMocks());

describe("network.creatorProfile", () => {
  it("blocks creator discovery without active Premium Access", async () => {
    vi.spyOn(db, "getPremiumAccessStatus").mockResolvedValue("none");
    const caller = appRouter.createCaller(context());

    await expect(caller.network.creatorProfile({ handle: "openframe" })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("returns the approved creator profile, active offers, and published posts for a premium fan", async () => {
    vi.spyOn(db, "getPremiumAccessStatus").mockResolvedValue("active");
    vi.spyOn(db, "getApprovedCreatorProfileByHandle").mockResolvedValue({
      id: 21,
      userId: 42,
      handle: "openframe",
      displayName: "Open Frame",
      bio: "Process-led photography.",
      avatarUrl: null,
      bannerUrl: null,
      category: "Visual diary",
      isDiscoverable: true,
      approvalStatus: "approved",
      payoutStatus: "ready",
      messagePolicy: "creator_members",
      allowTips: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    vi.spyOn(db, "listActiveCreatorOffers").mockResolvedValue([{
      id: 31,
      productType: "subscription",
      title: "Open Frame membership",
      description: "Monthly access",
      price: "12.00",
      currency: "USD",
    }]);
    vi.spyOn(db, "listPublishedCreatorPosts").mockResolvedValue([{
      id: 51,
      title: "Field notes",
      body: "A new collection.",
      accessType: "members",
      ppvPrice: null,
      publishedAt: new Date(),
    }]);

    const result = await appRouter.createCaller(context()).network.creatorProfile({ handle: "openframe" });

    expect(result.creator.handle).toBe("openframe");
    expect(result.offers[0]?.id).toBe(31);
    expect(result.posts[0]?.accessType).toBe("members");
  });
});
