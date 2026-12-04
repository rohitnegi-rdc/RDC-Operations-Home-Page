# --- Build stage: compile the SvelteKit app to a static site with Bun ---
FROM oven/bun:1 AS build
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

# --- Runtime stage: serve the prerendered static build with nginx ---
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
# Installed as a template: the nginx image renders it to conf.d/default.conf at
# start, filling in ${ACS_UPSTREAM}. The filter keeps nginx's own $variables intact.
COPY nginx.conf /etc/nginx/templates/default.conf.template
ENV ACS_UPSTREAM=http://127.0.0.1:6011 \
    NGINX_ENVSUBST_FILTER=^ACS_

EXPOSE 6009
