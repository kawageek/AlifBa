// Liste toutes les phrases à enregistrer (lues depuis www/data.js)
const { allPhrases } = require('../www/data.js');
process.stdout.write(JSON.stringify(allPhrases(), null, 1));
