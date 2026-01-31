import fs from 'fs';

const data = fs.writeFileSync('text.txt', 'nodejs notes', 'utf-8');
return data;