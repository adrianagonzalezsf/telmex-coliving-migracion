const fs = require('fs');
const path = require('path');

const htmlPath = path.resolve(__dirname, '../../Implementation/data-migration-mapping-v4.html');
const jsonPath = path.resolve(__dirname, '../../Implementation/mapeo-respaldo-20261120-1519.json');
const outPath  = path.resolve(__dirname, '../docs/migration/data-migration-mapping-v4.html');

const html = fs.readFileSync(htmlPath, 'utf8');
const raw  = fs.readFileSync(jsonPath, 'utf8');

// Embed JSON as JSON.parse of a base64 string — avoids all escaping issues
const b64 = Buffer.from(raw, 'utf8').toString('base64');

const inject = `<script>
(function(){
  var KEY = 'tmx-migration-mapping-v2';
  try {
    if (!localStorage.getItem(KEY)) {
      var b64 = '${b64}';
      var json = decodeURIComponent(escape(atob(b64)));
      localStorage.setItem(KEY, json);
      console.log('[mapeo] datos de respaldo precargados');
    }
  } catch(e) { console.warn('[mapeo] preload error:', e); }
})();
</script>
</body>`;

const out = html.replace('</body>', inject);
fs.writeFileSync(outPath, out, 'utf8');
console.log('Done. Output size:', Math.round(out.length / 1024), 'KB');
