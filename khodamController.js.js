
const khodamList = require('../data/khodamList.json');


const checkKhodam = (req, res) => {
    const { nama } = req.body; 

    if (!nama) {
        return res.status(400).json({ message: "Nama harus diisi!" });
    }

    const randomIndex = Math.floor(Math.random() * khodamList.length);
    const khodamDidapat = khodamList[randomIndex];

    res.status(200).json({
        user: nama,
        khodam: khodamDidapat,
        message: `Halo ${nama}, khodam yang ada di dalam dirimu adalah ${khodamDidapat}!`
    });
};

const getAllKhodam = (req, res) => {
    res.status(200).json({
        total: khodamList.length,
        data: khodamList
    });
};

module.exports = { checkKhodam, getAllKhodam };