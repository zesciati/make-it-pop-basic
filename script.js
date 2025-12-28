// Write your JavaScript code hereg

const links = document.querySelectorAll("a");

links.forEach(link => { 
    link.addEventListener("click", function(){
        links.forEach(item => {
            item.classList.remove('active')
        })
        this.classList.add('active');
    })
})

/*
1. iterasi setiap link untuk menambahkan eventlistener(line 5)
2. Function biasa (bukan arrow function) karena butuh this (line 6)
3. Loop melalui semua link lagi, hapus 'active' dari setiap link(line 8)
4. this merujuk pada link yang sedang diklik (karena menggunakan regular function), Menambahkan kelas 'active' ke link tersebut (line 10)
 */