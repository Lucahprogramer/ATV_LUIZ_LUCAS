const http = require('http');
const fs = require('fs');

let port = 3000;
let host = 'localhost';

const server = http.createServer((req, res) => {
    res.setHeader('Content-type', 'text/html');

    let html_page = '';

    switch(req.url) {
       
        case '/home':
            html_page = 'home.html';
            res.statusCode = 200;
            break;

        case '/servicos':
            html_page = 'services.html';
            res.statusCode = 200;
            break;

        default:
            res.statusCode = 404;
            res.end('<h1>Erro 404: Pagina nao encontrada</h1>');
            return;
    }

    fs.readFile('./HTML/' + html_page, (err, data) => {
        if(err) {
            console.log('Erro ao carregar a página: ' + html_page);
            res.statusCode = 500;
            res.end('<h1>Erro interno: Ficheiro HTML em falta na pasta</h1>'); 
        } else {
            res.write(data);
            res.end();
        }
    });
});

server.listen(port, host, () => {
    console.log('Servidor está no ar!!! Acesse http://localhost:3000');
});