const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

const shortHash = (content) => crypto.createHash('sha256').update(content).digest('hex').slice(0, 10);

// Cache busting: appends a content hash to the stylesheet and script URLs in
// the built index.html (e.g. css/style.css?v=3f9a1c2e4b). A deploy that changes
// a file changes its URL, so browsers can't pair new HTML with stale CSS/JS;
// unchanged files keep their URL and stay cached.
class CacheBustPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('CacheBustPlugin', (compilation) => {
      HtmlWebpackPlugin.getHooks(compilation).beforeEmit.tapAsync('CacheBustPlugin', (data, callback) => {
        const cssHash = shortHash(fs.readFileSync(path.resolve(__dirname, 'css/style.css')));
        const jsAsset = compilation.getAssets().find((asset) => asset.name.replace(/^\.\//, '') === 'js/app.js');
        if (!jsAsset) return callback(new Error('CacheBustPlugin: js/app.js not found in the build'));
        const jsHash = shortHash(jsAsset.source.source());

        data.html = data.html
          .replace('href="css/style.css"', `href="css/style.css?v=${cssHash}"`)
          .replace('src="js/app.js"', `src="js/app.js?v=${jsHash}"`);
        callback(null, data);
      });
    });
  }
}

module.exports = merge(common, {
  mode: 'production',
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',
      // The template already loads js/app.js; injecting it again would run the app twice.
      inject: false,
    }),
    new CacheBustPlugin(),
    new CopyPlugin({
      patterns: [
        { from: 'img', to: 'img' },
        { from: 'css', to: 'css' },
        { from: 'js/vendor', to: 'js/vendor' },
        { from: 'icon.svg', to: 'icon.svg' },
        { from: 'kevien_damico_cv.pdf', to: 'kevien_damico_cv.pdf' },
        { from: 'favicon.ico', to: 'favicon.ico' },
        { from: 'robots.txt', to: 'robots.txt' },
        { from: 'icon.png', to: 'icon.png' },
        { from: '404.html', to: '404.html' },
        { from: 'site.webmanifest', to: 'site.webmanifest' },
        { from: 'data', to: 'data', noErrorOnMissing: true },
      ],
    }),
  ],
});
