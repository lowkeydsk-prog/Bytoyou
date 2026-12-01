import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { orders } from "../drizzle/schema";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, protectedProcedure, publicProcedure, router } from "./_core/trpc";
import * as db from "./db";

const catalog = [
  { id: 1, slug: "starlink", category: "Internet via satélite", name: "Kit Starlink Standard", description: "Internet rápida onde a rede ainda não chega.", basePriceCents: 4299000, installationPriceCents: 550000, stock: 18 },
  { id: 6, slug: "starlink-mini", category: "Internet via satélite", name: "Kit Starlink Mini", description: "A experiência Starlink num formato mais compacto.", basePriceCents: 2999000, installationPriceCents: 450000, stock: 12 },
  { id: 2, slug: "dstv-explora", category: "Entretenimento", name: "DStv Explora", description: "Canais para toda a família, pronto a ligar.", basePriceCents: 499000, installationPriceCents: 250000, stock: 18 },
  { id: 7, slug: "dstv-hd-single", category: "Entretenimento", name: "DStv HD Single", description: "Entretenimento essencial num kit simples.", basePriceCents: 299000, installationPriceCents: 220000, stock: 14 },
  { id: 3, slug: "gotv", category: "Entretenimento", name: "GOtv Full Kit", description: "Diversão diária com instalação sem complicações.", basePriceCents: 269000, installationPriceCents: 200000, stock: 26 },
  { id: 4, slug: "camera-tapo-c200", category: "Segurança", name: "Câmera Interior Tapo C200", description: "Monitorização interior com rotação 360°.", basePriceCents: 399000, installationPriceCents: 250000, stock: 11 },
  { id: 8, slug: "camera-tapo-c320ws", category: "Segurança", name: "Câmera Exterior Tapo C320WS", description: "Segurança exterior com imagem 2K QHD.", basePriceCents: 599000, installationPriceCents: 300000, stock: 8 },
  { id: 9, slug: "camera-tapo-c500", category: "Segurança", name: "Câmera PTZ Tapo C500", description: "Cobertura exterior com pan/tilt remoto.", basePriceCents: 749000, installationPriceCents: 350000, stock: 6 },
  { id: 10, slug: "zap", category: "Entretenimento", name: "Kit ZAP", description: "Televisão por satélite com instalação simples.", basePriceCents: 349000, installationPriceCents: 220000, stock: 16 },
  { id: 11, slug: "remote-gotv", category: "Acessórios", name: "Remote GOtv", description: "Comando compatível com GOtv.", basePriceCents: 45000, installationPriceCents: 0, stock: 28 },
  { id: 12, slug: "cable-gotv-10m", category: "Acessórios", name: "Cabo GOtv 10 m", description: "Cabo de antena para GOtv.", basePriceCents: 35000, installationPriceCents: 0, stock: 28 },
  { id: 13, slug: "cable-dstv-16m", category: "Acessórios", name: "Cabo DStv 16 m", description: "Cabo de antena para DStv.", basePriceCents: 60000, installationPriceCents: 0, stock: 28 },
  { id: 14, slug: "lnb-dstv-4", category: "Acessórios", name: "LNB DStv Smart 4 saídas", description: "LNB Smart Quad.", basePriceCents: 85000, installationPriceCents: 0, stock: 28 },
  { id: 15, slug: "lnb-dstv-2", category: "Acessórios", name: "LNB DStv Smart 2 saídas", description: "LNB Smart Twin.", basePriceCents: 60000, installationPriceCents: 0, stock: 28 },
  { id: 16, slug: "lnb-simple", category: "Acessórios", name: "LNB Simple", description: "LNB universal.", basePriceCents: 45000, installationPriceCents: 0, stock: 28 },
  { id: 17, slug: "remote-dstv-hd-single", category: "Acessórios", name: "Remote DStv HD Single", description: "Comando original.", basePriceCents: 55000, installationPriceCents: 0, stock: 28 },
  { id: 18, slug: "remote-dstv-explora", category: "Acessórios", name: "Remote DStv Explora", description: "Comando Explora.", basePriceCents: 75000, installationPriceCents: 0, stock: 28 },
  { id: 19, slug: "dstv-antenna-kit", category: "Acessórios", name: "Kit de antena DStv", description: "Antena e acessórios.", basePriceCents: 250000, installationPriceCents: 150000, stock: 18 },
] as const;

const starlinkAddons = {
  "starlink-router-mini": { name: "Router Mini", priceCents: 399000 },
  "starlink-router-3": { name: "Router 3", priceCents: 599000 },
} as const;

const orderInput = z.object({
  productSlug: z.string().min(1),
  extraAccessorySlug: z.enum(["starlink-router-mini", "starlink-router-3"]).optional(),
  withInstallation: z.boolean(),
  customerName: z.string().min(2).max(160),
  customerEmail: z.string().email().max(320),
  customerPhone: z.string().min(8).max(40),
  province: z.string().min(2).max(80),
  address: z.string().min(5).max(1000),
  notes: z.string().max(1000).optional(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  catalog: router({
    list: publicProcedure.query(() => catalog),
  }),
  orders: router({
    create: publicProcedure.input(orderInput).mutation(async ({ ctx, input }) => {
      const product = catalog.find(item => item.slug === input.productSlug);
      if (!product) throw new TRPCError({ code: "NOT_FOUND", message: "Produto não encontrado" });
      if (product.stock <= 0) throw new TRPCError({ code: "BAD_REQUEST", message: "Produto sem stock" });

      const addon = input.extraAccessorySlug ? starlinkAddons[input.extraAccessorySlug] : undefined;
      if (addon && !input.productSlug.startsWith("starlink")) throw new TRPCError({ code: "BAD_REQUEST", message: "Esse extra só pode ser adicionado a um kit Starlink" });

      const unitPriceCents = input.withInstallation
        ? Math.round((product.basePriceCents + product.installationPriceCents + (addon?.priceCents ?? 0)) * 0.8)
        : product.basePriceCents + (addon?.priceCents ?? 0);
      const trackingCode = `BT-${String(Date.now()).slice(-7)}`;
      const result = await db.createOrder({
        trackingCode,
        userId: ctx.user?.id ?? null,
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        customerPhone: input.customerPhone,
        province: input.province,
        address: input.address,
        notes: [addon ? `Extra: ${addon.name}` : "", input.notes ?? ""].filter(Boolean).join(" · ") || null,
        totalCents: unitPriceCents,
        productId: product.id,
        withInstallation: input.withInstallation,
        unitPriceCents,
      });
      return { ...result, status: "awaiting_payment" as const, totalCents: unitPriceCents, deliveryEta: "3–14 dias" };
    }),
    mine: protectedProcedure.query(async ({ ctx }) => {
      const database = await db.getDb();
      if (!database) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database indisponível" });
      return database.select().from(orders).where(eq(orders.userId, ctx.user.id));
    }),
  }),
  tracking: router({
    lookup: publicProcedure.input(z.object({ code: z.string().min(3).max(32) })).query(async ({ input }) => {
      const order = await db.getOrderByTrackingCode(input.code.toUpperCase());
      if (!order) throw new TRPCError({ code: "NOT_FOUND", message: "Código de rastreio não encontrado" });
      return { code: order.trackingCode, status: order.status, message: "A encomenda foi encontrada.", eta: order.deliveryEta, customerName: order.customerName };
    }),
  }),
  admin: router({
    overview: adminProcedure.query(async () => ({
      campaign: "Black Friday 2026",
      discount: "20% em kit + instalação",
      protected: true,
      dataSource: "managed database",
    })),
    orders: adminProcedure.query(async () => {
      const database = await db.getDb();
      if (!database) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database indisponível" });
      return database.select().from(orders);
    }),
  }),
});

export type AppRouter = typeof appRouter;
