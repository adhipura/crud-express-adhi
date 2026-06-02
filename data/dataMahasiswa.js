let mahasiswa = [
    {
        id: 1,
        nama: "budi santoso",
        nim: "2024001",
        jurusan:"teknik informatika"
    },

    {
        id:2,
        nama:"ani rahayu",
        nim: "2024002",
        jurusan: "Sistem Informasi"
    }
]

let nextId = 3

module.exports = {mahasiswa, getNextId: () => nextId++}