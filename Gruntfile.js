module.exports = function (grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        // 1) Compila o LESS e gera o CSS comprimido
        less: {
            production: {
                options: {
                    compress: true
                },
                files: {
                    'dist/css/main.min.css': 'src/less/main.less'
                }
            }
        },

        // 2) Comprime (minifica) o JavaScript
        uglify: {
            target: {
                files: {
                    'dist/js/main.min.js': 'src/js/main.js'
                }
            }
        },

        // Recompila sozinho quando um arquivo muda
        watch: {
            less: {
                files: ['src/less/**/*.less'],
                tasks: ['less']
            },
            js: {
                files: ['src/js/**/*.js'],
                tasks: ['uglify']
            }
        }
    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-watch');

    // "npx grunt" roda as duas tarefas
    grunt.registerTask('default', ['less', 'uglify']);
};
