# public/photos — куда класть фотографии

Всё в этой папке Vite отдаёт как есть по адресу `/...`. Файл
`public/photos/drivers/norris.jpg` будет доступен в браузере по адресу
`/photos/drivers/norris.jpg` — так на него ссылается код (со слэшем в
начале, без слова `public`).

Названия файлов **обязаны совпадать** со списком ниже (регистр букв важен).
Формат — `.jpg` (можно поменять на `.png`, но тогда придётся поменять
расширение и в коде: `src/components/DriverPhoto.tsx`,
`src/components/CarPhoto.tsx`, `src/components/TrophyPhoto.tsx`).

Если файла нет или он не загрузился — на его месте автоматически покажется
аккуратная заглушка с номером/инициалами/названием команды, сайт не
сломается. Так что можно добавлять фото постепенно.

## photos/drivers/ — 22 файла (по одному на пилота)

```
norris.jpg       piastri.jpg      hamilton.jpg     leclerc.jpg
verstappen.jpg   hadjar.jpg       russell.jpg      antonelli.jpg
alonso.jpg       stroll.jpg       gasly.jpg        colapinto.jpg
albon.jpg        sainz.jpg        lawson.jpg       lindblad.jpg
hulkenberg.jpg   bortoleto.jpg    ocon.jpg          bearman.jpg
perez.jpg        bottas.jpg
```

Рекомендуемая пропорция изображения — портрет, примерно 200×240 (или любой
похожий вертикальный кадр — CSS обрежет под нужный размер).

## photos/cars/ — 11 файлов (по одному на команду)

```
mclaren.jpg   ferrari.jpg   redbull.jpg   mercedes.jpg   aston.jpg
alpine.jpg    williams.jpg  rb.jpg        audi.jpg       haas.jpg
cadillac.jpg
```

Рекомендуемая пропорция — альбомная, примерно 4:3.

## photos/trophy.jpg — 1 файл

Один файл `public/photos/trophy.jpg` — фото кубка/трофея для раздела
«Трофеи». Пропорция — тоже примерно 4:3.

## После добавления файлов

Перезапустите dev-сервер (Vite не всегда подхватывает новые файлы в
`public/` на лету):

```bash
# Ctrl+C, затем
npm run dev
```
