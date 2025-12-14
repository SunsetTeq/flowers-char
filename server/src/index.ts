import "dotenv/config";
import Fastify, { FastifyReply, FastifyRequest } from "fastify";
import cors from "@fastify/cors";
import { randomBytes } from "node:crypto";

// 1) Создаём приложение Fastify.
// logger:true — чтобы ты видел в консоли запросы и ошибки.
const app = Fastify({ logger: true });

// 2) Разрешаем фронту ходить на бэк (CORS).
// origin берём из .env — чтобы не хардкодить.
// credentials:true пригодится позже для httpOnly cookies (refresh).
app.register(cors, {
  origin: process.env.CORS_ORIGIN,
  credentials: true,
});

// 3) Healthcheck — стандартный эндпоинт “жив ли сервер”.
// Он нужен и для тебя, и потом для деплоя/healthchecks.
app.get("/health", async () => {
  return { ok: true, name: "flowers-char", ts: Date.now() };
});

// 4) Временный “фейковый” эндпоинт под тему.
// Это просто чтобы клиент уже мог рисовать таблицу,
// пока мы не подключили БД.
app.get("/flowers", async () => {
  return {
    items: [
      { id: "1", name: "Rose", color: "red" },
      { id: "2", name: "Tulip", color: "yellow" },
      { id: "3", name: "Lily", color: "white" },
    ],
    total: 3,
  };
});

// затычка чтобы фронт запускался
app.post("/api/auth/login", async () => {
  const auth_token = randomBytes(24).toString("hex"); // 48 символов
  return { auth_token };
});

// 5) Единый обработчик ошибок.
// Чтобы любые ошибки возвращались в одном формате,
// а не “то строка, то HTML, то undefined”.
function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function getStatusCode(err: unknown): number {
  if (
    isRecord(err) &&
    typeof err.statusCode === "number" &&
    err.statusCode >= 400
  ) {
    return err.statusCode;
  }
  return 500;
}

function getErrorMessage(err: unknown): string | undefined {
  if (err instanceof Error) return err.message;
  if (isRecord(err) && typeof err.message === "string") return err.message;
  return undefined;
}

app.setErrorHandler(
  (err: unknown, _req: FastifyRequest, reply: FastifyReply) => {
    const status = getStatusCode(err);
    const message =
      status === 500
        ? "Internal Server Error"
        : getErrorMessage(err) ?? "Request Error";

    reply.status(status).send({ error: { message } });
  }
);

// 6) Запуск сервера.
// host "0.0.0.0" — чтобы он нормально работал в Docker/на VPS.
// (Если поставить localhost, в контейнере/сети часто будут сюрпризы.)
async function main() {
  const port = Number(process.env.PORT ?? 3001);
  await app.listen({ port, host: "0.0.0.0" });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
