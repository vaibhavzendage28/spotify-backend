const express = require('express');
const multer = require('multer');
const musicControllers = require('../controllers/music.controllers');
const authMiddleware = require('../middlewares/auth.middlewares');

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
});

router.post('/upload-music', authMiddleware.authUser, authMiddleware.authArtist, upload.single('music'), musicControllers.createMusic);
router.post('/create-album', authMiddleware.authUser, authMiddleware.authArtist, musicControllers.createAlbum);
router.get('/get-all-musics', authMiddleware.authUser, musicControllers.getAllMusics);
router.get('/get-all-albums', authMiddleware.authUser, musicControllers.getAllAlbums);
router.get('/get-album/:id', authMiddleware.authUser, musicControllers.getAlbumById);

module.exports = router;