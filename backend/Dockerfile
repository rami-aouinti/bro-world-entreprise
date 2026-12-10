FROM composer:2 AS composer
FROM php:8.4-cli
RUN apt-get update && apt-get install -y --no-install-recommends unzip libonig-dev libpng-dev libjpeg62-turbo-dev libwebp-dev && docker-php-ext-configure gd --with-jpeg --with-webp && docker-php-ext-install pdo_mysql mbstring gd && rm -rf /var/lib/apt/lists/*
COPY --from=composer /usr/bin/composer /usr/bin/composer
WORKDIR /app
COPY composer.json ./
RUN COMPOSER_ALLOW_SUPERUSER=1 composer install --no-interaction --prefer-dist --no-dev --no-scripts
COPY . .
RUN COMPOSER_ALLOW_SUPERUSER=1 composer dump-autoload --no-dev --optimize
EXPOSE 8080
CMD ["php","-d","variables_order=EGPCS","-S","0.0.0.0:8080","-t","public","public/index.php"]
