import gulp from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import imagemin from 'gulp-imagemin';
import uglify from 'gulp-uglify';

const { src, dest, parallel, watch } = gulp;
const sass = gulpSass(dartSass);

// 1) Compila o SASS e gera o CSS comprimido
function styles() {
    return src('./src/styles/main.scss')
        .pipe(sass({ style: 'compressed' }).on('error', sass.logError))
        .pipe(dest('./dist/css'));
}

// 2) Comprime as imagens (encoding: false para o Gulp 5 não corromper arquivos binários)
function images() {
    return src('./src/images/**/*', { encoding: false })
        .pipe(imagemin())
        .pipe(dest('./dist/images'));
}

// 3) Comprime (minifica) o JavaScript
function scripts() {
    return src('./src/scripts/*.js')
        .pipe(uglify())
        .pipe(dest('./dist/js'));
}

// Recompila sozinho quando um arquivo muda
function watchFiles() {
    watch('./src/styles/**/*.scss', styles);
    watch('./src/scripts/*.js', scripts);
    watch('./src/images/**/*', images);
}

export { styles, images, scripts };
export const build = parallel(styles, images, scripts);
export { watchFiles as watch };
export default build;
