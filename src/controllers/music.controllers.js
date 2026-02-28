const Music = require('../models/music.model');
const Album = require('../models/album.model');
const {uploadFile} = require('../services/sorage.service');
const jwt = require('jsonwebtoken');

const createMusic = async (req, res) => {
    try {
        // creating music using multer and uploading it to imagekit
        const {title} = req.body;
        if(!title) {
            return res.status(400).json({ message: 'Title is required' });
        }
        const file = req.file;
        if(!file) {
            return res.status(400).json({ message: 'Music file is required' });
        }

        const uploadResult = await uploadFile(file.buffer.toString('base64'));

        const music = await Music.create({
            title,
            uri: uploadResult.url,
            artist: req.user._id,
        });

        return res.status(201).json({ message: 'Music created successfully', music });

    } catch (error) {
        console.error('Error creating music:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const createAlbum = async (req, res) => {
    try {
        const {title, musics} = req.body;
        if(!title || !musics || !Array.isArray(musics) || musics.length === 0) {
            return res.status(400).json({ message: 'Title and at least one music are required' });
        }

        const album = await Album.create({
            title,
            musics,
            artist: req.user._id,
        });
        
        return res.status(201).json({ message: 'Album created successfully', album });

    } catch (error) {
        console.error('Error creating album:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const getAllMusics = async (req, res) => {
    try {
        const musics = await Music.find().populate('artist', 'username');
        // limit and skip can be added for pagination
        return res.status(200).json({ musics, message: 'Musics fetched successfully' });
    } catch (error) {
        console.error('Error fetching all musics:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const getAllAlbums = async (req, res) => {
    try {
        const albums = await Album.find().select("title artist").populate('artist', 'username');  
        return res.status(200).json({ albums, message: 'Albums fetched successfully' });
    } catch (error) {
        console.error('Error fetching all albums:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const getAlbumById = async (req, res) => {
    try {
        const {id} = req.params;
        const album = await Album.findById(id).populate('artist', 'username').populate('musics');

        return res.status(200).json({ album, message: 'Album fetched successfully' });
    } catch (error) {
        console.error('Error fetching album by id:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById
};