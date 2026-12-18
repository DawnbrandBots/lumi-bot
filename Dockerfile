ARG NODE_VERSION=lts
FROM node:${NODE_VERSION} AS base
WORKDIR /app
COPY package*.json yarn.lock ./
RUN cat /etc/os-release /etc/debian_version && node --version && yarn --prod

FROM base AS dev
RUN yarn

FROM dev AS build
COPY . .
RUN yarn build

FROM base AS db-init
COPY src ./src
COPY scripts ./scripts
COPY fire-emblem-shadows-data/data ./fire-emblem-shadows-data/data
COPY fire-emblem-shadows-data/LICENSE ./fire-emblem-shadows-data/LICENSE
CMD ["sh", "scripts/dockerInitDbs.sh"]

FROM base AS bot
ARG REVISION
LABEL org.opencontainers.image.title="Lumi Discord bot"
LABEL org.opencontainers.image.authors=bastionbotdev@gmail.com
LABEL org.opencontainers.image.source=https://github.com/DawnbrandBots/lumi-bot
LABEL org.opencontainers.image.licenses=AGPL-3.0-or-later
LABEL org.opencontainers.image.revision=${REVISION}
ENV REVISION=${REVISION}
WORKDIR /app
COPY --from=build /app/dist .
COPY COPYING .
# 1000:1000 -> node user:group in official node docker image
# Have to use ids instead of names to pass hadolint check.
USER 1000:1000
CMD ["node", "--enable-source-maps", "."]
