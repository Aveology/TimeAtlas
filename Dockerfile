FROM nginx:stable-alpine
LABEL org.opencontainers.image.title="Time Atlas"
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY api/ /usr/share/atlas-api/
COPY site/ /usr/share/nginx/html/
# The API uses nginx's own scripting module, which the image already holds. nginx -t stops the build if anything is wrong
RUN chmod -R a+rX /usr/share/nginx/html /usr/share/atlas-api \
 && sed -i '1i load_module modules/ngx_http_js_module.so;' /etc/nginx/nginx.conf \
 && nginx -t
EXPOSE 80
HEALTHCHECK --interval=60s --timeout=3s --start-period=5s CMD wget -qO- http://127.0.0.1/healthz || exit 1
