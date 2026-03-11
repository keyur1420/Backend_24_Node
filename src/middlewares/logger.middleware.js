const kleur = require("kleur");
const dayjs = require("dayjs");

const isProd = process.env.NODE_ENV === "production";

if (isProd) {
  kleur.enabled = false;
}

const logger = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const status = res.statusCode;

    const time = dayjs().format("YYYY-MM-DD HH:mm:ss");
    const method = `[${req.method}]`;
    const url = req.originalUrl;
    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
    const responseTime = `${duration}ms`;
    const user = req.user?.id || "guest";

    const isSuccess = status >= 200 && status < 300;

    const prefix = isSuccess ? kleur.green("SUCCESS") : kleur.red("ERROR");

    console.log(
      `${prefix} ${kleur.cyan(method)} ${kleur.yellow(url)} ` +
        `${isSuccess ? kleur.green(status) : kleur.red(status)} ` +
        `${kleur.magenta(responseTime)} | ${kleur.gray(time)} | ` +
        `ip=${ip} user=${user}`
    );
  });

  next();
};

module.exports = logger;
