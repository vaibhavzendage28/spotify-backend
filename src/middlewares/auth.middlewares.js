const jwt = require('jsonwebtoken');

const authUser = (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            console.error('Error verifying token:', error);
            return res.status(401).json({ message: 'Unauthorized' });
        }
        req.user = decoded;
        next();
    } catch (error) {
        console.error('Error in auth middleware:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const authArtist = (req, res, next) => {
    try {
        if(req.user.role !== 'artist') {
            return res.status(403).json({ message: 'Forbidden [You do not have permission to access this resource]' });
        }
        next();
    } catch (error) {
        console.error('Error in authArtist middleware:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    authUser,
    authArtist
};