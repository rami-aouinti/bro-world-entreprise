FROM composer:2 AS composer
FROM php:8.4-cli
RUN docker-php-ext-install pdo_mysql
COPY --from=composer /usr/bin/composer /usr/bin/composer
WORKDIR /app
COPY composer.json ./
RUN composer install --no-interaction --prefer-dist --no-dev --no-scripts
COPY . .
RUN composer dump-autoload --no-dev --optimize
EXPOSE 8080
CMD ["php","-S","0.0.0.0:8080","-t","public","public/index.php"]
