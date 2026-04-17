import 'dotenv/config'

const port = process.env.PORT || 3000;
const host = process.env.HOST || 'localhost';

app.listen(port, host, () => {
    console.log('server listening on port ' + port);
})
