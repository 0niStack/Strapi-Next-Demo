# strapi-next-demo

Strapi 5 (Postgres) backend + Next.js 15 frontend, Docker Compose.

## Run

```
./setup.sh
docker compose up -d --build
docker compose logs -f strapi
```

- Strapi admin: http://localhost:1337/admin (create the first admin on first visit)
- Strapi API: http://localhost:1337/api/articles
- Next.js: http://localhost:3000

Three sample articles are seeded on first start and the public role gets `find` and `findOne` on Article.

## Test

```
./test.sh
```

## Reset

```
docker compose down -v
```
