FROM node:24-alpine

ENV HOST=0.0.0.0
ENV PORT=8080

WORKDIR /app

COPY --chown=node:node index.html ./index.html
COPY --chown=node:node assets ./assets
COPY --chown=node:node server ./server

USER node

EXPOSE 8080

CMD ["node", "server/index.js"]
