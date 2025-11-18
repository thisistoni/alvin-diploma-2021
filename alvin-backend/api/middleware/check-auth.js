/* Importieren der benötigten Frameworks */
const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../../config');

/* 
    Die Folgende Code-Zeile überprüft ob der Nutzer der die Anfrage an der Server sendet eingeloggt ist und somit der Token
    im Authorization Header mit gesendet wird, damit wird sichergestellt das der User die bestehenden Rechte für die Abfrage 
    besitzt.
 */
module.exports = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization) {
            return res.status(401).json({
                message: 'Auth failed'
            });
        }

        const token = authorization.split(" ")[1] || authorization;
        const decoded = jwt.verify(token, jwtSecret);
        req.userData = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Auth failed'
        });
    }
};