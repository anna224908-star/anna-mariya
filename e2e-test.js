const http = require('http');

function postBook(book) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(book);
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/books',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(body)); } catch (e) { resolve(body); }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

function getBooks() {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:5000/api/books', (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(body)); } catch (e) { resolve(body); }
      });
    }).on('error', reject);
  });
}

(async () => {
  try {
    console.log('Posting test book...');
    const created = await postBook({ title: 'E2E Test Book', author: 'Tester', genre: 'Fiction', price: 9.99 });
    console.log('Created:', created);

    console.log('\nFetching all books...');
    const books = await getBooks();
    console.log('Books count:', Array.isArray(books) ? books.length : 'N/A');
    console.log(books);
  } catch (err) {
    console.error('E2E test failed:', err.message || err);
    process.exit(1);
  }
})();
