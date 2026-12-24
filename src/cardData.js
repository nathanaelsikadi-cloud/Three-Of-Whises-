const g = {
 English: ['May your home be warm and your heart be full this Christmas.','Wishing you quiet joy, good company, and a little magic.','May the light of Christmas follow you into the new year.','Merry Christmas! May every door you knock on open with kindness.'],
 Indonesia: ['Semoga damai Natal memenuhi hati, kasih menguatkan langkah, dan harapan selalu menyertai perjalanan hidupmu.','Selamat Natal! Semoga rumahmu penuh tawa dan hatimu penuh syukur.','Kiranya terang Natal menuntunmu melewati hari-hari yang berat.','Semoga sukacita Natal tinggal lebih lama daripada kue di toples.'],
 Matematika: ['May your happiness approach infinity, your worries approach zero, and your blessings never stop increasing.','May your joy grow exponentially and your troubles converge to zero.','Semoga kasihmu seperti π: tak berujung dan tak pernah berulang membosankan.','May the sum of your good days be a divergent series.'],
 Lucu: ['I wanted to send snow, but it melted in the envelope.','Semoga berat badanmu tetap, walau nastarmu bertambah.','Santa saw your search history. You get socks.','Selamat Natal! Kado menyusul, menunggu tanggal gajian.'],
 Inspirasi: ['A small light still matters in a long night.','Jadilah hadiah bagi seseorang hari ini.','Peace begins with one gentle word.','Harapan kecil hari ini bisa menjadi sukacita besar esok.'],
 Acak: ['Someone is grateful you exist. Merry Christmas!','Jangan lupa memeluk orang rumah hari ini.','This card grants one extra slice of cake.','Lonceng berbunyi: waktunya beristirahat sejenak.']
}
export default Object.entries(g).flatMap(([cat, l]) => l.map(text => ({ cat, text })))
