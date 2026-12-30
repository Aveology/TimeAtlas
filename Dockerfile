FROM nginx:stable-alpine
LABEL org.opencontainers.image.title="Time Atlas"
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY site/ /usr/share/nginx/html/
RUN chmod -R a+rX /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=60s --timeout=3s --start-period=5s CMD wget -qO- http://127.0.0.1/healthz || exit 1
